'use strict';
// Knight School correspondence chess. The server is the referee: clients send a move, chess.js checks it here.
// Same shape as the STRATTEO and Invasion servers (accounts, games, WebSocket, APNs push, sweep job).
const crypto = require('crypto');
const express = require('express');
const bcrypt = require('bcryptjs');
const { WebSocketServer } = require('ws');
const { Chess } = require('chess.js');

const USERNAME = /^[A-Za-z0-9_]{3,16}$/;
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const SQUARE = /^[a-h][1-8]$/;
const BUNDLE_ID = process.env.APPLE_BUNDLE_ID || 'com.matteomajnoni.knightschool';
const DAY = 24 * 3600e3;
const DAYS_ALLOWED = [1, 3, 7];
const INVITE_TTL_MS = 7 * DAY;
const MAX_ACTIVE_GAMES = 40;
const MAX_WAITING_INVITES = 5;
const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // no 0, 1, I, O

async function defaultAppleVerify(identityToken) {
  const { createRemoteJWKSet, jwtVerify } = await import('jose');
  const jwks = createRemoteJWKSet(new URL('https://appleid.apple.com/auth/keys'));
  const { payload } = await jwtVerify(identityToken, jwks, { issuer: 'https://appleid.apple.com', audience: BUNDLE_ID });
  return { sub: payload.sub, email: payload.email };
}

/**
 * Builds the HTTP app plus a WebSocket attach function and the sweep job.
 * deps: { db, push(userId, text, data), appleVerify(token), now(), authLimit, botKey }
 */
function createApp({ db, push = async () => {}, appleVerify = defaultAppleVerify, now = () => Date.now(), authLimit = 30, botKey = process.env.BOT_KEY }) {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '16kb' }));
  // The page runs from app://local, so every origin must be allowed. There are no cookies, only bearer tokens.
  app.use((req, res, next) => {
    res.set({
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Headers': 'authorization, content-type',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Max-Age': '86400',
    });
    if (req.method === 'OPTIONS') return res.sendStatus(204);
    next();
  });
  const sockets = new Map(); // userId -> Set<ws>

  const q = {
    userById: db.prepare('SELECT * FROM users WHERE id = ?'),
    userByEmail: db.prepare('SELECT * FROM users WHERE email = ?'),
    userByApple: db.prepare('SELECT * FROM users WHERE apple_sub = ?'),
    userByName: db.prepare('SELECT * FROM users WHERE username = ?'),
    session: db.prepare('SELECT user_id FROM sessions WHERE token = ?'),
    game: db.prepare('SELECT * FROM games WHERE id = ?'),
    gameByCode: db.prepare('SELECT * FROM games WHERE code = ?'),
    myGames: db.prepare(`SELECT * FROM games WHERE (creator_id = @u OR opponent_id = @u OR white_id = @u OR black_id = @u)
                         AND (status IN ('invited','playing') OR updated_at > @since) ORDER BY updated_at DESC LIMIT 80`),
    active: db.prepare(`SELECT * FROM games WHERE (creator_id = @u OR opponent_id = @u OR white_id = @u OR black_id = @u)
                        AND status IN ('invited','playing')`),
    saveGame: db.prepare(`UPDATE games SET status=@status, opponent_id=@opponent_id, open=@open, white_id=@white_id, black_id=@black_id,
                          white_rating=@white_rating, black_rating=@black_rating, moves=@moves, fen=@fen, turn=@turn, result=@result,
                          reason=@reason, draw_offer_by=@draw_offer_by, deadline=@deadline, warned=@warned, updated_at=@updated_at WHERE id=@id`),
  };

  // ---------- helpers ----------
  const newId = () => crypto.randomBytes(12).toString('hex');
  const publicUser = (u, rating) => (u ? { id: u.id, username: u.username, rating: rating ?? u.rating, wins: u.wins, losses: u.losses, draws: u.draws, bot: !!u.bot } : null);
  const body = (req) => req.body || {};

  function newCode() {
    for (;;) {
      let code = '';
      for (let i = 0; i < 8; i += 1) code += CODE_ALPHABET[crypto.randomInt(CODE_ALPHABET.length)];
      if (!q.gameByCode.get(code)) return code;
    }
  }

  function clampRating(value) {
    const n = Math.round(Number(value));
    return Number.isFinite(n) ? Math.max(100, Math.min(3000, n)) : undefined;
  }
  function touchRating(userId, value) {
    const rating = clampRating(value);
    if (rating !== undefined) db.prepare('UPDATE users SET rating = ? WHERE id = ?').run(rating, userId);
  }

  function issueSession(userId) {
    const token = crypto.randomBytes(32).toString('hex');
    db.prepare('INSERT INTO sessions (token, user_id, created_at) VALUES (?, ?, ?)').run(token, userId, now());
    return { token, user: publicUser(q.userById.get(userId)) };
  }

  // A small guard against password guessing: attempts per address and minute.
  const attempts = new Map();
  function limited(req, res, next) {
    const t = now();
    const key = req.ip;
    const entry = attempts.get(key);
    if (!entry || t > entry.reset) attempts.set(key, { count: 1, reset: t + 60e3 });
    else if (++entry.count > authLimit) return res.status(429).json({ error: 'Too many attempts. Wait a minute.' });
    next();
  }

  function auth(req, res, next) {
    const h = req.headers.authorization || '';
    const token = h.startsWith('Bearer ') ? h.slice(7) : null;
    const row = token && q.session.get(token);
    if (!row) return res.status(401).json({ error: 'Not signed in' });
    req.user = q.userById.get(row.user_id);
    if (!req.user) return res.status(401).json({ error: 'Not signed in' });
    next();
  }

  const sideOf = (g, uid) => (g.white_id === uid ? 'w' : g.black_id === uid ? 'b' : null);
  const involved = (g, uid) => g.creator_id === uid || g.opponent_id === uid || g.white_id === uid || g.black_id === uid;
  const listMoves = (g) => (g.moves ? g.moves.split(' ') : []);
  const idsOf = (g) => [...new Set([g.creator_id, g.opponent_id, g.white_id, g.black_id].filter(Boolean))];
  const otherOf = (g, uid) => (g.white_id === uid ? g.black_id : g.black_id === uid ? g.white_id : g.creator_id === uid ? g.opponent_id : g.creator_id);

  function replay(g) {
    const chess = new Chess();
    for (const san of listMoves(g)) chess.move(san);
    return chess;
  }

  function yourTurn(g, uid) {
    if (g.status === 'invited') return g.opponent_id === uid && g.creator_id !== uid;
    if (g.status === 'playing') return g.turn === sideOf(g, uid);
    return false;
  }

  function dto(g, uid) {
    const side = sideOf(g, uid);
    const oppId = otherOf(g, uid);
    const opp = oppId ? q.userById.get(oppId) : null;
    let opponent = null;
    if (opp) opponent = publicUser(opp, g.status === 'playing' || g.status === 'finished' ? (side === 'w' ? g.black_rating : g.white_rating) ?? opp.rating : undefined);
    else if (g.status !== 'invited' || g.opponent_id) opponent = { id: oppId || 'gone', username: 'Deleted player', rating: 1000, wins: 0, losses: 0, draws: 0 };
    const moves = listMoves(g);
    return {
      id: g.id,
      status: g.status,
      mySide: side,
      opponent,
      createdByMe: g.creator_id === uid,
      open: !!g.open,
      code: g.creator_id === uid && g.status === 'invited' ? g.code : null,
      creatorColor: g.creator_id === uid ? g.creator_color : null,
      days: g.days,
      moves: g.moves,
      ply: moves.length,
      fen: g.fen,
      turn: g.turn,
      yourTurn: yourTurn(g, uid),
      result: g.result,
      reason: g.reason,
      drawOffer: g.draw_offer_by ? (g.draw_offer_by === uid ? 'me' : 'them') : null,
      deadline: g.deadline,
      myRating: side ? (side === 'w' ? g.white_rating : g.black_rating) : null,
      createdAt: g.created_at,
      updatedAt: g.updated_at,
    };
  }

  function persist(g) {
    g.updated_at = now();
    q.saveGame.run(g);
  }

  function notify(g, userIds = idsOf(g)) {
    for (const uid of userIds) {
      const set = sockets.get(uid);
      if (!set) continue;
      const msg = JSON.stringify({ type: 'game', game: dto(g, uid) });
      for (const ws of set) if (ws.readyState === 1) ws.send(msg);
    }
  }

  /** Games waiting for this player. `current` is the game being changed right now, not yet saved. */
  function turnsFor(uid, current) {
    const rows = q.active.all({ u: uid }).filter((row) => !current || row.id !== current.id);
    if (current && (current.status === 'invited' || current.status === 'playing')) rows.push(current);
    return rows.filter((row) => yourTurn(row, uid)).length;
  }

  function nameOf(uid) {
    const u = uid && q.userById.get(uid);
    return u && u.username ? `@${u.username}` : 'Your opponent';
  }

  /** Always push: an open WebSocket does not mean the app is in the foreground. The app hides the banner itself. */
  function nudge(uid, text, g) {
    if (!uid) return;
    push(uid, text, { gameId: g.id, badge: turnsFor(uid, g) }).catch(() => {});
  }

  function finish(g, result, reason) {
    g.status = 'finished';
    g.result = result;
    g.reason = reason;
    g.deadline = null;
    g.draw_offer_by = null;
    const w = g.white_id && q.userById.get(g.white_id);
    const b = g.black_id && q.userById.get(g.black_id);
    const bump = (u, field) => u && db.prepare(`UPDATE users SET ${field} = ${field} + 1 WHERE id = ?`).run(u.id);
    if (result === '1-0') { bump(w, 'wins'); bump(b, 'losses'); }
    else if (result === '0-1') { bump(b, 'wins'); bump(w, 'losses'); }
    else { bump(w, 'draws'); bump(b, 'draws'); }
  }

  function cancel(g, reason) {
    g.status = 'cancelled';
    g.reason = reason;
    g.deadline = null;
    g.draw_offer_by = null;
  }

  const winnerSide = (g) => (g.result === '1-0' ? 'w' : g.result === '0-1' ? 'b' : null);

  /** Both seats are known: fix colours, snapshot ratings and start the clock. */
  function start(g, accepter) {
    const creatorWhite = g.creator_color === 'white' ? true : g.creator_color === 'black' ? false : crypto.randomInt(2) === 0;
    g.opponent_id = accepter.id;
    g.open = 0;
    g.white_id = creatorWhite ? g.creator_id : accepter.id;
    g.black_id = creatorWhite ? accepter.id : g.creator_id;
    g.white_rating = q.userById.get(g.white_id).rating;
    g.black_rating = q.userById.get(g.black_id).rating;
    g.status = 'playing';
    g.moves = '';
    g.fen = new Chess().fen();
    g.turn = 'w';
    g.deadline = now() + g.days * DAY;
    g.warned = 0;
  }

  function loadMine(req, res) {
    const g = q.game.get(req.params.id);
    if (!g || !involved(g, req.user.id)) {
      res.status(404).json({ error: 'Game not found' });
      return null;
    }
    return g;
  }

  const wrap = (fn) => (req, res) => {
    try {
      const out = fn(req, res);
      if (out && typeof out.catch === 'function') out.catch((e) => fail(res, e));
    } catch (e) {
      fail(res, e);
    }
  };
  function fail(res, e) {
    if (res.headersSent) return;
    if (e && e.code === 'SQLITE_CONSTRAINT_UNIQUE') return res.status(409).json({ error: 'Already taken' });
    console.error('[server]', e);
    res.status(500).json({ error: 'Server error' });
  }

  // ---------- routes ----------
  const r = express.Router();

  r.get('/health', (req, res) => res.json({ ok: true }));

  r.post('/auth/register', limited, wrap(async (req, res) => {
    const email = String(body(req).email || '').trim().toLowerCase();
    const password = String(body(req).password || '');
    const username = String(body(req).username || '').trim();
    if (!EMAIL.test(email)) return res.status(400).json({ error: 'Invalid email' });
    if (password.length < 8) return res.status(400).json({ error: 'Password too short' });
    if (q.userByEmail.get(email)) return res.status(409).json({ error: 'Email already registered' });
    const name = USERNAME.test(username) && !q.userByName.get(username) ? username : null;
    const id = newId();
    const hash = await bcrypt.hash(password, 10);
    const bot = botKey && body(req).botKey === botKey ? 1 : 0; // only the house bot knows this key
    db.prepare('INSERT INTO users (id, email, password_hash, username, rating, bot, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)')
      .run(id, email, hash, name, clampRating(body(req).rating) ?? 1000, bot, now());
    res.json(issueSession(id));
  }));

  r.post('/auth/login', limited, wrap(async (req, res) => {
    const email = String(body(req).email || '').trim().toLowerCase();
    const u = q.userByEmail.get(email);
    if (!u || !u.password_hash || !(await bcrypt.compare(String(body(req).password || ''), u.password_hash))) {
      return res.status(401).json({ error: 'Wrong email or password' });
    }
    res.json(issueSession(u.id));
  }));

  r.post('/auth/apple', limited, wrap(async (req, res) => {
    let claims;
    try {
      claims = await appleVerify(String(body(req).identityToken || ''));
    } catch (e) {
      return res.status(401).json({ error: 'Invalid Apple token' });
    }
    let u = q.userByApple.get(claims.sub);
    if (!u && claims.email) {
      u = q.userByEmail.get(claims.email.toLowerCase());
      if (u) db.prepare('UPDATE users SET apple_sub = ? WHERE id = ?').run(claims.sub, u.id);
    }
    if (!u) {
      const id = newId();
      db.prepare('INSERT INTO users (id, email, apple_sub, rating, created_at) VALUES (?, ?, ?, ?, ?)')
        .run(id, claims.email ? claims.email.toLowerCase() : null, claims.sub, clampRating(body(req).rating) ?? 1000, now());
      u = q.userById.get(id);
    }
    res.json(issueSession(u.id));
  }));

  r.get('/me', auth, (req, res) => res.json(publicUser(req.user)));

  r.put('/me/username', auth, (req, res) => {
    const name = String(body(req).username || '').trim();
    if (!USERNAME.test(name)) return res.status(400).json({ error: 'Invalid username' });
    const taken = q.userByName.get(name);
    if (taken && taken.id !== req.user.id) return res.status(409).json({ error: 'Username taken' });
    db.prepare('UPDATE users SET username = ? WHERE id = ?').run(name, req.user.id);
    res.json(publicUser(q.userById.get(req.user.id)));
  });

  // The app's own game rating. The server only stores it to show it and to snapshot it when a game starts.
  r.put('/me/rating', auth, (req, res) => {
    const rating = clampRating(body(req).rating);
    if (rating === undefined) return res.status(400).json({ error: 'Invalid rating' });
    touchRating(req.user.id, rating);
    res.json(publicUser(q.userById.get(req.user.id)));
  });

  r.delete('/me', auth, (req, res) => {
    const uid = req.user.id;
    for (const g of q.active.all({ u: uid })) {
      const other = otherOf(g, uid);
      if (g.status === 'invited') {
        if (g.creator_id === uid) cancel(g, 'cancelled');
        else g.status = 'declined';
      } else if (listMoves(g).length < 2) {
        cancel(g, 'aborted');
      } else {
        finish(g, sideOf(g, uid) === 'w' ? '0-1' : '1-0', 'resignation');
      }
      persist(g);
      notify(g, other ? [other] : []);
    }
    for (const col of ['creator_id', 'opponent_id', 'white_id', 'black_id']) {
      db.prepare(`UPDATE games SET ${col} = NULL WHERE ${col} = ?`).run(uid);
    }
    db.prepare('DELETE FROM users WHERE id = ?').run(uid);
    for (const ws of sockets.get(uid) || []) ws.close();
    res.json({});
  });

  r.get('/users/search', auth, (req, res) => {
    const term = String(req.query.q || '').trim();
    if (term.length < 2) return res.json([]);
    const like = term.replace(/[%_\\]/g, (c) => `\\${c}`) + '%';
    const rows = db.prepare(`SELECT * FROM users WHERE username LIKE ? ESCAPE '\\' AND id != ? ORDER BY length(username) LIMIT 20`)
      .all(like, req.user.id);
    res.json(rows.map((u) => publicUser(u)));
  });

  r.post('/devices', auth, (req, res) => {
    const token = String(body(req).token || '');
    if (!/^[0-9a-f]{32,200}$/i.test(token)) return res.status(400).json({ error: 'Bad token' });
    const env = body(req).env === 'sandbox' ? 'sandbox' : 'production';
    db.prepare(`INSERT INTO devices (token, user_id, env, updated_at) VALUES (?, ?, ?, ?)
                ON CONFLICT(token) DO UPDATE SET user_id = excluded.user_id, env = excluded.env, updated_at = excluded.updated_at`)
      .run(token, req.user.id, env, now());
    res.json({});
  });

  r.get('/games', auth, (req, res) => {
    const rows = q.myGames.all({ u: req.user.id, since: now() - 3 * DAY });
    // A game the friend declined only matters to the person who asked.
    res.json(rows.filter((g) => g.status !== 'declined' || g.creator_id === req.user.id).map((g) => dto(g, req.user.id)));
  });

  r.get('/games/:id', auth, (req, res) => {
    const g = loadMine(req, res);
    if (g) res.json(dto(g, req.user.id));
  });

  // Three ways to start: a named friend, an open seek anyone can take, or a share code.
  r.post('/games', auth, (req, res) => {
    const b = body(req);
    if (!req.user.username) return res.status(400).json({ error: 'Pick a username first' });
    const color = ['white', 'black', 'random'].includes(b.color) ? b.color : 'random';
    const days = DAYS_ALLOWED.includes(Number(b.days)) ? Number(b.days) : 3;
    if (q.active.all({ u: req.user.id }).length >= MAX_ACTIVE_GAMES) return res.status(409).json({ error: 'Too many games in progress' });
    const waiting = q.active.all({ u: req.user.id }).filter((g) => g.status === 'invited' && g.creator_id === req.user.id).length;
    if (waiting >= MAX_WAITING_INVITES) return res.status(409).json({ error: 'Too many open invitations. Cancel one first.' });

    let opponent = null;
    if (b.opponent) {
      opponent = q.userByName.get(String(b.opponent).trim());
      if (!opponent || opponent.id === req.user.id) return res.status(404).json({ error: 'Player not found' });
    }
    touchRating(req.user.id, b.rating);
    const id = newId();
    const t = now();
    const open = !opponent && b.open ? 1 : 0;
    const code = !opponent && !open ? newCode() : null;
    db.prepare(`INSERT INTO games (id, status, creator_id, opponent_id, creator_color, open, code, days, created_at, updated_at)
                VALUES (?, 'invited', ?, ?, ?, ?, ?, ?, ?, ?)`).run(id, req.user.id, opponent ? opponent.id : null, color, open, code, days, t, t);
    const g = q.game.get(id);
    if (opponent) {
      notify(g, [opponent.id]);
      nudge(opponent.id, `${nameOf(req.user.id)} challenges you to a game!`, g);
    }
    res.json(dto(g, req.user.id));
  });

  const answer = (accept) => (req, res) => {
    const g = q.game.get(req.params.id);
    const uid = req.user.id;
    if (!g || g.status !== 'invited') return res.status(404).json({ error: 'Nothing to answer' });
    const friend = g.opponent_id === uid;
    const seek = !!g.open && g.creator_id !== uid;
    if (!friend && !(accept && seek)) return res.status(404).json({ error: 'Nothing to answer' });
    if (!req.user.username) return res.status(400).json({ error: 'Pick a username first' });
    return answerGame(g, req, res, accept);
  };

  function answerGame(g, req, res, accept) {
    const uid = req.user.id;
    if (accept && q.active.all({ u: uid }).length >= MAX_ACTIVE_GAMES) return res.status(409).json({ error: 'Too many games in progress' });
    if (!accept) {
      g.status = 'declined';
      persist(g);
      notify(g, [g.creator_id]);
      return res.json(dto(g, uid));
    }
    touchRating(uid, body(req).rating);
    start(g, q.userById.get(uid));
    persist(g);
    notify(g);
    const text = `${nameOf(uid)} accepted your game.`;
    nudge(g.creator_id, g.white_id === g.creator_id ? `${text} You are White, your move!` : `${text} You are Black.`, g);
    return res.json(dto(g, uid));
  }
  r.post('/games/:id/accept', auth, answer(true));
  r.post('/games/:id/decline', auth, answer(false));

  r.get('/seeks', auth, (req, res) => {
    const rows = db.prepare(`SELECT * FROM games WHERE open = 1 AND status = 'invited' AND creator_id != ? ORDER BY created_at DESC LIMIT 50`).all(req.user.id);
    res.json(rows.map((g) => ({ id: g.id, creator: publicUser(q.userById.get(g.creator_id)), color: g.creator_color, days: g.days, createdAt: g.created_at })));
  });

  r.get('/invites/:code', auth, (req, res) => {
    const g = q.gameByCode.get(String(req.params.code).toUpperCase());
    if (!g || g.status !== 'invited') return res.status(404).json({ error: 'Invitation not found or already used' });
    res.json({ id: g.id, creator: publicUser(q.userById.get(g.creator_id)), color: g.creator_color, days: g.days, mine: g.creator_id === req.user.id });
  });

  r.post('/invites/:code/accept', auth, (req, res) => {
    const g = q.gameByCode.get(String(req.params.code).toUpperCase());
    if (!g || g.status !== 'invited') return res.status(404).json({ error: 'Invitation not found or already used' });
    if (g.creator_id === req.user.id) return res.status(409).json({ error: 'This is your own invitation' });
    if (!req.user.username) return res.status(400).json({ error: 'Pick a username first' });
    return answerGame(g, req, res, true);
  });

  r.post('/games/:id/move', auth, wrap((req, res) => {
    const g = loadMine(req, res);
    if (!g) return;
    if (g.status !== 'playing') return res.status(409).json({ error: 'The game is not in progress' });
    const b = body(req);
    const moves = listMoves(g);
    if (Number.isInteger(b.ply) && b.ply !== moves.length) return res.status(409).json({ error: 'The board changed. Refreshing.' });
    const side = sideOf(g, req.user.id);
    if (g.turn !== side) return res.status(422).json({ error: 'It is not your turn' });
    if (!SQUARE.test(String(b.from)) || !SQUARE.test(String(b.to))) return res.status(422).json({ error: 'Illegal move' });
    const chess = replay(g);
    let move;
    try {
      move = chess.move({ from: b.from, to: b.to, promotion: /^[qrbn]$/.test(String(b.promotion)) ? b.promotion : undefined });
    } catch (e) {
      return res.status(422).json({ error: 'Illegal move' });
    }
    moves.push(move.san);
    g.moves = moves.join(' ');
    g.fen = chess.fen();
    g.turn = chess.turn();
    g.draw_offer_by = null; // playing on declines a draw offer
    g.warned = 0;
    const other = side === 'w' ? g.black_id : g.white_id;

    let outcome = null;
    if (chess.isCheckmate()) outcome = [side === 'w' ? '1-0' : '0-1', 'checkmate'];
    else if (chess.isStalemate()) outcome = ['1/2-1/2', 'stalemate'];
    else if (chess.isInsufficientMaterial()) outcome = ['1/2-1/2', 'insufficient material'];
    else if (chess.isThreefoldRepetition()) outcome = ['1/2-1/2', 'repetition'];
    else if (chess.isDrawByFiftyMoves()) outcome = ['1/2-1/2', 'fifty-move rule'];

    if (outcome) {
      finish(g, outcome[0], outcome[1]);
      nudge(other, outcome[0] === '1/2-1/2' ? `Draw against ${nameOf(req.user.id)} (${outcome[1]}).` : `${nameOf(req.user.id)} played ${move.san}. You lost by ${outcome[1]}.`, g);
    } else {
      g.deadline = now() + g.days * DAY;
      nudge(other, `${nameOf(req.user.id)} played ${move.san}. Your move.`, g);
    }
    persist(g);
    notify(g);
    res.json(dto(g, req.user.id));
  }));

  r.post('/games/:id/resign', auth, (req, res) => {
    const g = loadMine(req, res);
    if (!g) return;
    if (g.status !== 'playing') return res.status(409).json({ error: 'The game is not in progress' });
    const side = sideOf(g, req.user.id);
    const other = side === 'w' ? g.black_id : g.white_id;
    finish(g, side === 'w' ? '0-1' : '1-0', 'resignation');
    nudge(other, `${nameOf(req.user.id)} resigned. You win!`, g);
    persist(g);
    notify(g);
    res.json(dto(g, req.user.id));
  });

  // Before each side has moved, either player can abort. Nobody gains or loses rating.
  r.post('/games/:id/abort', auth, (req, res) => {
    const g = loadMine(req, res);
    if (!g) return;
    const uid = req.user.id;
    const waiting = g.status === 'invited' && g.creator_id === uid;
    const early = g.status === 'playing' && listMoves(g).length < 2;
    if (!waiting && !early) return res.status(409).json({ error: 'The game cannot be aborted any more' });
    const other = otherOf(g, uid);
    cancel(g, waiting ? 'cancelled' : 'aborted');
    persist(g);
    if (other) nudge(other, `${nameOf(uid)} aborted the game.`, g);
    notify(g);
    res.json(dto(g, uid));
  });

  r.post('/games/:id/draw', auth, (req, res) => {
    const g = loadMine(req, res);
    if (!g) return;
    if (g.status !== 'playing') return res.status(409).json({ error: 'The game is not in progress' });
    const uid = req.user.id;
    const other = otherOf(g, uid);
    const action = body(req).action;
    if (action === 'offer') {
      if (g.draw_offer_by === other) { finish(g, '1/2-1/2', 'agreement'); }
      else if (g.draw_offer_by !== uid) {
        g.draw_offer_by = uid;
        nudge(other, `${nameOf(uid)} offers a draw.`, g);
      }
    } else if (action === 'accept' || action === 'decline') {
      if (g.draw_offer_by !== other) return res.status(409).json({ error: 'No draw offer to answer' });
      if (action === 'accept') { finish(g, '1/2-1/2', 'agreement'); nudge(other, `${nameOf(uid)} accepted your draw offer.`, g); }
      else g.draw_offer_by = null;
    } else {
      return res.status(400).json({ error: 'Unknown action' });
    }
    persist(g);
    notify(g);
    res.json(dto(g, uid));
  });

  app.use('/v1', r);
  app.use((req, res) => res.status(404).json({ error: 'Not found' }));

  // ---------- housekeeping: clocks, expired invitations, a warning a day before a deadline ----------
  function sweep() {
    const t = now();
    const rows = db.prepare(`SELECT * FROM games WHERE status IN ('invited','playing')`).all();
    for (const g of rows) {
      if (g.status === 'playing') {
        const left = g.deadline - t;
        if (left > 0) {
          if (left < DAY && g.days > 1 && !g.warned) {
            g.warned = 1;
            persist(g);
            const mover = g.turn === 'w' ? g.white_id : g.black_id;
            nudge(mover, `About 24 hours left to move against ${nameOf(otherOf(g, mover))}.`, g);
          }
          continue;
        }
        if (listMoves(g).length < 2) cancel(g, 'no move in time');
        else {
          const loser = g.turn;
          finish(g, loser === 'w' ? '0-1' : '1-0', 'timeout');
          nudge(loser === 'w' ? g.white_id : g.black_id, 'You ran out of time and lost a game.', g);
        }
        persist(g);
        notify(g);
      } else if (t - g.created_at > INVITE_TTL_MS) {
        cancel(g, 'expired');
        persist(g);
        notify(g);
      }
    }
  }

  function attach(server) {
    const wss = new WebSocketServer({ noServer: true });
    server.on('upgrade', (req, socket, head) => {
      const url = new URL(req.url, 'http://x');
      if (!url.pathname.endsWith('/v1/ws')) return socket.destroy();
      const row = q.session.get(url.searchParams.get('token') || '');
      if (!row) return socket.destroy();
      wss.handleUpgrade(req, socket, head, (ws) => {
        const uid = row.user_id;
        if (!sockets.has(uid)) sockets.set(uid, new Set());
        sockets.get(uid).add(ws);
        ws.isAlive = true;
        ws.on('pong', () => { ws.isAlive = true; });
        ws.on('close', () => {
          const set = sockets.get(uid);
          if (set) {
            set.delete(ws);
            if (!set.size) sockets.delete(uid);
          }
        });
        ws.send(JSON.stringify({ type: 'hello' }));
      });
    });
    const ping = setInterval(() => {
      for (const set of sockets.values()) {
        for (const ws of set) {
          if (!ws.isAlive) { ws.terminate(); continue; }
          ws.isAlive = false;
          ws.ping();
        }
      }
    }, 30e3);
    ping.unref();
    server.on('close', () => clearInterval(ping));
  }

  return { app, attach, sweep };
}

module.exports = { createApp };
