'use strict';
// KnightBot: a player account that is driven through the public API like anyone else.
// It accepts challenges sent to it, answers moves after a short human-looking pause, and (when it has room)
// takes open seeks that have been waiting a while. The server marks its account as a bot, and the app shows that.
const { Chess } = require('chess.js');
const { chooseMove } = require('../src/botplay');

function runBot({
  base = 'http://127.0.0.1:3079/v1',
  email,
  password,
  botKey,
  username = 'KnightBot',
  rating = 800,
  delay = [4000, 20000], // ms before it replies
  seekAfter = 5 * 60e3, // takes an open seek only after it has waited this long
  maxGames = 8,
  pollMs = 15000,
  log = () => {},
} = {}) {
  let token = null;
  let stopped = false;
  const timers = new Map(); // game id -> timeout, so a game is answered once

  async function api(method, path, body) {
    const res = await fetch(base + path, {
      method,
      headers: { 'content-type': 'application/json', ...(token ? { authorization: `Bearer ${token}` } : {}) },
      body: body ? JSON.stringify(body) : undefined,
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) throw Object.assign(new Error(json.error || `HTTP ${res.status}`), { status: res.status });
    return json;
  }

  async function signIn() {
    try {
      token = (await api('POST', '/auth/login', { email, password })).token;
    } catch (e) {
      if (e.status !== 401) throw e;
      token = (await api('POST', '/auth/register', { email, password, username, rating, botKey })).token;
    }
    await api('PUT', '/me/rating', { rating });
  }

  function movesOf(game) {
    const chess = new Chess();
    for (const san of game.moves ? game.moves.split(' ') : []) chess.move(san);
    return chess;
  }

  function scheduleMove(game) {
    if (timers.has(game.id)) return;
    const wait = delay[0] + Math.random() * (delay[1] - delay[0]);
    timers.set(game.id, setTimeout(async () => {
      timers.delete(game.id);
      if (stopped) return;
      try {
        const fresh = await api('GET', `/games/${game.id}`);
        if (fresh.status !== 'playing' || !fresh.yourTurn) return;
        const chess = movesOf(fresh);
        const move = chooseMove(chess);
        if (move) await api('POST', `/games/${fresh.id}/move`, { ...move, ply: fresh.ply });
      } catch (e) {
        log('move failed', game.id, e.message);
      }
    }, wait));
  }

  async function tick() {
    if (stopped) return;
    if (!token) await signIn();
    const games = await api('GET', '/games');
    let active = 0;
    for (const game of games) {
      if (game.status === 'invited' && game.yourTurn) {
        await api('POST', `/games/${game.id}/accept`, { rating }).catch((e) => log('accept failed', e.message));
      } else if (game.status === 'playing') {
        active += 1;
        if (game.drawOffer === 'them') {
          // Accepts a draw in a long game, declines early ones.
          await api('POST', `/games/${game.id}/draw`, { action: game.ply >= 60 ? 'accept' : 'decline' }).catch(() => {});
        } else if (game.yourTurn) {
          scheduleMove(game);
        }
      }
    }
    if (active < maxGames) {
      const seeks = await api('GET', '/seeks');
      const old = seeks.find((s) => Date.now() - s.createdAt > seekAfter);
      if (old) await api('POST', `/games/${old.id}/accept`, { rating }).catch((e) => log('seek failed', e.message));
    }
  }

  const loop = setInterval(() => tick().catch((e) => { log('tick failed', e.message); token = null; }), pollMs);
  loop.unref();
  tick().catch((e) => { log('first tick failed', e.message); token = null; });

  return {
    tick,
    stop() {
      stopped = true;
      clearInterval(loop);
      for (const t of timers.values()) clearTimeout(t);
    },
  };
}

module.exports = { runBot };
