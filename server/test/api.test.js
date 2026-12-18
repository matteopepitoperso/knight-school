'use strict';
const test = require('node:test');
const assert = require('node:assert');
const http = require('http');
const WebSocket = require('ws');
const { openDb } = require('../src/db');
const { createApp } = require('../src/app');

async function start(opts = {}) {
  const db = openDb(':memory:');
  const pushes = [];
  let clock = Date.now();
  const { app, attach, sweep } = createApp({
    db,
    push: async (uid, text, data) => pushes.push({ uid, text, data }),
    appleVerify: async (t) => {
      if (!t.startsWith('ok:')) throw new Error('bad');
      return { sub: t.slice(3), email: `${t.slice(3)}@privaterelay.appleid.com` };
    },
    now: () => clock,
    ...opts,
  });
  const server = http.createServer(app);
  attach(server);
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const base = `http://127.0.0.1:${server.address().port}/v1`;
  const call = async (method, path, body, token) => {
    const res = await fetch(base + path, {
      method,
      headers: { 'content-type': 'application/json', ...(token ? { authorization: `Bearer ${token}` } : {}) },
      body: body ? JSON.stringify(body) : undefined,
    });
    return { status: res.status, body: await res.json() };
  };
  return { server, base, call, pushes, sweep, advance: (ms) => { clock += ms; }, close: () => server.close() };
}

async function user(s, name, rating) {
  const r = await s.call('POST', '/auth/register', { email: `${name}@x.io`, password: 'password1', username: name, rating });
  assert.strictEqual(r.status, 200);
  return r.body.token;
}

/** Plays moves given as "e2e4" strings, alternating a (white) and b (black). Returns the last response. */
async function play(s, id, tokens, moves) {
  let last;
  for (let i = 0; i < moves.length; i += 1) {
    const m = moves[i];
    last = await s.call('POST', `/games/${id}/move`, { from: m.slice(0, 2), to: m.slice(2, 4), promotion: m[4], ply: i }, tokens[i % 2]);
    assert.strictEqual(last.status, 200, `${m}: ${JSON.stringify(last.body)}`);
  }
  return last;
}

/** A friend challenge that is accepted, with a as White. */
async function startGame(s, a, b, extra = {}) {
  const created = await s.call('POST', '/games', { opponent: 'bob', color: 'white', ...extra }, a);
  assert.strictEqual(created.status, 200);
  const accepted = await s.call('POST', `/games/${created.body.id}/accept`, null, b);
  assert.strictEqual(accepted.body.status, 'playing');
  return created.body.id;
}

test('accounts: register, duplicate, login, username, search, rating, apple, delete, cors', async () => {
  const s = await start();
  try {
    const a = await user(s, 'alice');
    assert.strictEqual((await s.call('POST', '/auth/register', { email: 'alice@x.io', password: 'password1' })).status, 409);
    assert.strictEqual((await s.call('POST', '/auth/login', { email: 'alice@x.io', password: 'nope-nope' })).status, 401);
    assert.strictEqual((await s.call('POST', '/auth/login', { email: 'ALICE@x.io', password: 'password1' })).status, 200);
    const b = await user(s, 'bob', 1234);
    assert.strictEqual((await s.call('GET', '/me', null, b)).body.rating, 1234, 'registration carries the app rating');
    assert.strictEqual((await s.call('PUT', '/me/username', { username: 'Alice' }, b)).status, 409, 'case-insensitive unique');
    assert.strictEqual((await s.call('PUT', '/me/username', { username: 'b' }, b)).status, 400);
    assert.strictEqual((await s.call('PUT', '/me/rating', { rating: 99999 }, b)).body.rating, 3000, 'rating is clamped');
    assert.strictEqual((await s.call('PUT', '/me/rating', { rating: 'x' }, b)).status, 400);
    assert.deepStrictEqual((await s.call('GET', '/users/search?q=al', null, b)).body.map((u) => u.username), ['alice']);
    assert.strictEqual((await s.call('GET', '/me', null, 'garbage')).status, 401);

    assert.strictEqual((await s.call('POST', '/auth/apple', { identityToken: 'nope' })).status, 401);
    const ap1 = await s.call('POST', '/auth/apple', { identityToken: 'ok:sub1' });
    const ap2 = await s.call('POST', '/auth/apple', { identityToken: 'ok:sub1' });
    assert.strictEqual(ap1.body.user.id, ap2.body.user.id, 'same Apple user maps to one account');
    assert.strictEqual((await s.call('POST', '/games', { open: true }, ap1.body.token)).status, 400, 'username needed first');

    const pre = await fetch(s.base + '/games', { method: 'OPTIONS', headers: { origin: 'app://local', 'access-control-request-method': 'GET' } });
    assert.strictEqual(pre.status, 204);
    assert.strictEqual(pre.headers.get('access-control-allow-origin'), '*');

    assert.strictEqual((await s.call('DELETE', '/me', null, a)).status, 200);
    assert.strictEqual((await s.call('GET', '/me', null, a)).status, 401);
  } finally {
    s.close();
  }
});

test('login attempts are limited per address', async () => {
  const s = await start({ authLimit: 3 });
  try {
    for (let i = 0; i < 3; i += 1) assert.strictEqual((await s.call('POST', '/auth/login', { email: 'x@x.io', password: 'whatever1' })).status, 401);
    assert.strictEqual((await s.call('POST', '/auth/login', { email: 'x@x.io', password: 'whatever1' })).status, 429);
  } finally {
    s.close();
  }
});

test('friend challenge: invite, accept, moves to checkmate, ratings snapshot, record, pushes', async () => {
  const s = await start();
  try {
    const a = await user(s, 'alice', 1100);
    const b = await user(s, 'bob', 1300);
    assert.strictEqual((await s.call('POST', '/games', { opponent: 'nobody' }, a)).status, 404);
    assert.strictEqual((await s.call('POST', '/games', { opponent: 'alice' }, a)).status, 404, 'not yourself');
    const created = await s.call('POST', '/games', { opponent: 'bob', color: 'white', days: 7 }, a);
    const id = created.body.id;
    assert.strictEqual(created.body.status, 'invited');
    assert.strictEqual(created.body.days, 7);
    assert.ok(s.pushes.some((p) => p.text.includes('challenges you')), 'invite push');
    assert.strictEqual((await s.call('POST', `/games/${id}/accept`, null, a)).status, 404, 'challenger cannot accept');
    assert.strictEqual((await s.call('GET', '/games', null, b)).body[0].yourTurn, true, 'invite waits for bob');

    const g = (await s.call('POST', `/games/${id}/accept`, { rating: 1310 }, b)).body;
    assert.strictEqual(g.status, 'playing');
    assert.strictEqual(g.mySide, 'b');
    assert.strictEqual(g.opponent.username, 'alice');
    assert.strictEqual(g.opponent.rating, 1100, 'opponent rating is the snapshot');
    assert.strictEqual(g.myRating, 1310);
    assert.strictEqual(g.turn, 'w');
    assert.ok(s.pushes.some((p) => p.text.includes('You are White, your move')), 'white is told to move');

    // wrong turn, illegal move, stale ply
    assert.strictEqual((await s.call('POST', `/games/${id}/move`, { from: 'e7', to: 'e5', ply: 0 }, b)).status, 422);
    assert.strictEqual((await s.call('POST', `/games/${id}/move`, { from: 'e2', to: 'e5', ply: 0 }, a)).status, 422);
    assert.strictEqual((await s.call('POST', `/games/${id}/move`, { from: 'z9', to: 'e5', ply: 0 }, a)).status, 422);
    assert.strictEqual((await s.call('POST', `/games/${id}/move`, { from: 'e2', to: 'e4', ply: 3 }, a)).status, 409, 'stale ply');

    // Scholar's mate: the game ends with White winning by checkmate
    const done = await play(s, id, [a, b], ['e2e4', 'e7e5', 'f1c4', 'b8c6', 'd1h5', 'g8f6', 'h5f7']);
    assert.strictEqual(done.body.status, 'finished');
    assert.strictEqual(done.body.result, '1-0');
    assert.strictEqual(done.body.reason, 'checkmate');
    assert.strictEqual(done.body.moves.split(' ').pop(), 'Qxf7#');
    assert.ok(s.pushes.some((p) => p.uid !== undefined && p.text.includes('You lost by checkmate')));
    assert.strictEqual((await s.call('POST', `/games/${id}/move`, { from: 'a7', to: 'a6', ply: 7 }, b)).status, 409, 'finished');

    const me = (await s.call('GET', '/me', null, a)).body;
    assert.strictEqual(me.wins, 1);
    assert.strictEqual((await s.call('GET', '/me', null, b)).body.losses, 1);
    assert.strictEqual(me.rating, 1100, 'the server never changes ratings');
  } finally {
    s.close();
  }
});

test('promotion, repetition draw and resign', async () => {
  const s = await start();
  try {
    const a = await user(s, 'alice');
    const b = await user(s, 'bob');
    // threefold repetition by shuffling knights
    let id = await startGame(s, a, b);
    const last = await play(s, id, [a, b], ['g1f3', 'g8f6', 'f3g1', 'f6g8', 'g1f3', 'g8f6', 'f3g1', 'f6g8']);
    assert.strictEqual(last.body.result, '1/2-1/2');
    assert.strictEqual(last.body.reason, 'repetition');
    assert.strictEqual((await s.call('GET', '/me', null, a)).body.draws, 1);

    // resign
    id = await startGame(s, a, b);
    await play(s, id, [a, b], ['e2e4']);
    const r = (await s.call('POST', `/games/${id}/resign`, null, b)).body;
    assert.strictEqual(r.result, '1-0');
    assert.strictEqual(r.reason, 'resignation');
    assert.strictEqual((await s.call('POST', `/games/${id}/resign`, null, b)).status, 409);

    // promotion with a capture: the pawn takes on b8 and becomes a queen
    id = await startGame(s, a, b);
    const promo = await play(s, id, [a, b], ['a2a4', 'b7b5', 'a4b5', 'a7a6', 'b5a6', 'g7g6', 'a6a7', 'g6g5', 'a7b8q']);
    assert.strictEqual(promo.body.moves.split(' ').pop(), 'axb8=Q');
    assert.strictEqual((await s.call('POST', `/games/${id}/move`, { from: 'g8', to: 'f6', ply: 9 }, b)).status, 200);
  } finally {
    s.close();
  }
});

test('draw offers: offer, decline, move declines, accept, crossing offers', async () => {
  const s = await start();
  try {
    const a = await user(s, 'alice');
    const b = await user(s, 'bob');
    let id = await startGame(s, a, b);
    await play(s, id, [a, b], ['e2e4', 'e7e5']);
    assert.strictEqual((await s.call('POST', `/games/${id}/draw`, { action: 'accept' }, b)).status, 409, 'nothing to accept');
    let g = (await s.call('POST', `/games/${id}/draw`, { action: 'offer' }, a)).body;
    assert.strictEqual(g.drawOffer, 'me');
    assert.strictEqual((await s.call('GET', `/games/${id}`, null, b)).body.drawOffer, 'them');
    assert.ok(s.pushes.some((p) => p.text.includes('offers a draw')));
    g = (await s.call('POST', `/games/${id}/draw`, { action: 'decline' }, b)).body;
    assert.strictEqual(g.drawOffer, null);

    await s.call('POST', `/games/${id}/draw`, { action: 'offer' }, a);
    await s.call('POST', `/games/${id}/move`, { from: 'g1', to: 'f3', ply: 2 }, a);
    await s.call('POST', `/games/${id}/draw`, { action: 'offer' }, b);
    assert.strictEqual((await s.call('GET', `/games/${id}`, null, a)).body.drawOffer, 'them', 'a move by the offerer does not clear the new offer');
    g = (await s.call('POST', `/games/${id}/draw`, { action: 'accept' }, a)).body;
    assert.strictEqual(g.result, '1/2-1/2');
    assert.strictEqual(g.reason, 'agreement');

    id = await startGame(s, a, b);
    await play(s, id, [a, b], ['e2e4', 'e7e5']);
    await s.call('POST', `/games/${id}/draw`, { action: 'offer' }, a);
    g = (await s.call('POST', `/games/${id}/draw`, { action: 'offer' }, b)).body;
    assert.strictEqual(g.result, '1/2-1/2', 'crossing offers agree');
  } finally {
    s.close();
  }
});

test('abort before both have moved, decline, cancel', async () => {
  const s = await start();
  try {
    const a = await user(s, 'alice', 1000);
    const b = await user(s, 'bob', 1000);
    let id = await startGame(s, a, b);
    let g = (await s.call('POST', `/games/${id}/abort`, null, b)).body;
    assert.strictEqual(g.status, 'cancelled');
    assert.strictEqual((await s.call('GET', '/me', null, a)).body.wins, 0);

    id = await startGame(s, a, b);
    await play(s, id, [a, b], ['e2e4', 'e7e5']);
    assert.strictEqual((await s.call('POST', `/games/${id}/abort`, null, a)).status, 409, 'too late to abort');

    const created = await s.call('POST', '/games', { opponent: 'bob' }, a);
    g = (await s.call('POST', `/games/${created.body.id}/decline`, null, b)).body;
    assert.strictEqual(g.status, 'declined');
    assert.strictEqual((await s.call('GET', '/games', null, a)).body.some((x) => x.id === created.body.id && x.status === 'declined'), true, 'the asker sees the decline');
    assert.strictEqual((await s.call('GET', '/games', null, b)).body.some((x) => x.id === created.body.id), false, 'the decliner does not');

    const open = await s.call('POST', '/games', { open: true }, a);
    g = (await s.call('POST', `/games/${open.body.id}/abort`, null, a)).body;
    assert.strictEqual(g.status, 'cancelled');
    assert.strictEqual((await s.call('GET', '/seeks', null, b)).body.length, 0, 'cancelled seeks disappear');
  } finally {
    s.close();
  }
});

test('open seeks: listed for others, accepted by anyone, colours assigned', async () => {
  const s = await start();
  try {
    const a = await user(s, 'alice', 1500);
    const b = await user(s, 'bob', 900);
    const c = await user(s, 'carol');
    const seek = (await s.call('POST', '/games', { open: true, days: 1, color: 'random' }, a)).body;
    assert.strictEqual(seek.code, null, 'an open seek has no code');
    assert.strictEqual((await s.call('GET', '/seeks', null, a)).body.length, 0, 'not in your own list');
    const list = (await s.call('GET', '/seeks', null, b)).body;
    assert.strictEqual(list.length, 1);
    assert.strictEqual(list[0].creator.username, 'alice');
    assert.strictEqual(list[0].creator.rating, 1500);
    assert.strictEqual(list[0].days, 1);

    assert.strictEqual((await s.call('POST', `/games/${seek.id}/accept`, null, a)).status, 404, 'not your own seek');
    const g = (await s.call('POST', `/games/${seek.id}/accept`, null, b)).body;
    assert.strictEqual(g.status, 'playing');
    assert.ok(['w', 'b'].includes(g.mySide));
    const ga = (await s.call('GET', `/games/${seek.id}`, null, a)).body;
    assert.notStrictEqual(ga.mySide, g.mySide, 'opposite colours');
    assert.strictEqual((await s.call('GET', '/seeks', null, c)).body.length, 0, 'taken seeks leave the list');
    assert.strictEqual((await s.call('POST', `/games/${seek.id}/accept`, null, c)).status, 404, 'a taken seek cannot be taken twice');
    assert.strictEqual((await s.call('POST', `/games/${seek.id}/decline`, null, c)).status, 404, 'strangers cannot decline');
  } finally {
    s.close();
  }
});

test('share code: preview, accept, single use, not your own', async () => {
  const s = await start();
  try {
    const a = await user(s, 'alice');
    const b = await user(s, 'bob');
    const c = await user(s, 'carol');
    const made = (await s.call('POST', '/games', { color: 'black', days: 3 }, a)).body;
    assert.match(made.code, /^[A-HJ-NP-Z2-9]{8}$/);
    assert.strictEqual(made.creatorColor, 'black');
    assert.strictEqual((await s.call('GET', '/seeks', null, b)).body.length, 0, 'a code invite is not listed');
    assert.strictEqual((await s.call('POST', `/games/${made.id}/accept`, null, b)).status, 404, 'cannot join by id');

    const preview = (await s.call('GET', `/invites/${made.code.toLowerCase()}`, null, b)).body;
    assert.strictEqual(preview.creator.username, 'alice');
    assert.strictEqual((await s.call('POST', `/invites/${made.code}/accept`, null, a)).status, 409, 'own invitation');
    const g = (await s.call('POST', `/invites/${made.code}/accept`, null, b)).body;
    assert.strictEqual(g.status, 'playing');
    assert.strictEqual(g.mySide, 'w', 'alice chose black, so bob is white');
    assert.strictEqual((await s.call('POST', `/invites/${made.code}/accept`, null, c)).status, 404, 'single use');
    assert.strictEqual((await s.call('GET', '/invites/NOSUCHCD', null, c)).status, 404);
  } finally {
    s.close();
  }
});

test('clocks: warning a day before, timeout loses, no first move cancels, invites expire', async () => {
  const s = await start();
  try {
    const a = await user(s, 'alice');
    const b = await user(s, 'bob');
    const id = await startGame(s, a, b, { days: 3 });
    await play(s, id, [a, b], ['e2e4', 'e7e5', 'g1f3']);
    // black to move with 3 days; 2.5 days later nothing happens, 2.5 days is inside the last 24 hours? no: 0.5 day left
    s.advance(2.5 * 24 * 3600e3);
    const before = s.pushes.length;
    s.sweep();
    assert.ok(s.pushes.slice(before).some((p) => p.text.includes('24 hours left')), 'warning push');
    s.sweep();
    assert.strictEqual(s.pushes.filter((p) => p.text.includes('24 hours left')).length, 1, 'warned once');

    s.advance(24 * 3600e3);
    s.sweep();
    const g = (await s.call('GET', `/games/${id}`, null, a)).body;
    assert.strictEqual(g.status, 'finished');
    assert.strictEqual(g.reason, 'timeout');
    assert.strictEqual(g.result, '1-0', 'black was to move');

    const idle = await startGame(s, a, b, { days: 1 });
    s.advance(2 * 24 * 3600e3);
    s.sweep();
    assert.strictEqual((await s.call('GET', `/games/${idle}`, null, a)).body.status, 'cancelled', 'no move made, no rating changes');

    const invite = (await s.call('POST', '/games', { opponent: 'bob' }, a)).body;
    s.advance(8 * 24 * 3600e3);
    s.sweep();
    assert.strictEqual((await s.call('GET', `/games/${invite.id}`, null, a)).body.status, 'cancelled');
  } finally {
    s.close();
  }
});

test('websocket delivers opponent moves; a push is sent even while connected', async () => {
  const s = await start();
  try {
    const a = await user(s, 'alice');
    const b = await user(s, 'bob');
    const id = await startGame(s, a, b);
    const ws = new WebSocket(s.base.replace('http', 'ws') + `/ws?token=${b}`);
    const messages = [];
    await new Promise((r) => ws.on('open', r));
    ws.on('message', (m) => messages.push(JSON.parse(m)));
    const before = s.pushes.length;
    await s.call('POST', `/games/${id}/move`, { from: 'e2', to: 'e4', ply: 0 }, a);
    await new Promise((r) => setTimeout(r, 100));
    const update = messages.find((m) => m.type === 'game');
    assert.ok(update, 'live update received');
    assert.strictEqual(update.game.ply, 1);
    assert.strictEqual(update.game.yourTurn, true);
    assert.strictEqual(s.pushes.length, before + 1);
    assert.ok(s.pushes[s.pushes.length - 1].text.includes('e4'), 'push names the move');
    assert.strictEqual(s.pushes[s.pushes.length - 1].data.badge, 1, 'badge counts games waiting for you');
    ws.close();
  } finally {
    s.close();
  }
});

test('devices register, and deleting an account resigns games and cancels invitations', async () => {
  const s = await start();
  try {
    const a = await user(s, 'alice');
    const b = await user(s, 'bob');
    assert.strictEqual((await s.call('POST', '/devices', { token: 'zz' }, a)).status, 400);
    assert.strictEqual((await s.call('POST', '/devices', { token: 'ab'.repeat(32), env: 'sandbox' }, a)).status, 200);

    const live = await startGame(s, a, b);
    await play(s, live, [a, b], ['e2e4', 'e7e5']);
    const fresh = await startGame(s, a, b);
    const pending = (await s.call('POST', '/games', { opponent: 'bob' }, a)).body.id;
    await s.call('DELETE', '/me', null, a);
    const g = (await s.call('GET', `/games/${live}`, null, b)).body;
    assert.strictEqual(g.result, '0-1');
    assert.strictEqual(g.reason, 'resignation');
    assert.strictEqual(g.opponent.username, 'Deleted player');
    assert.strictEqual((await s.call('GET', `/games/${fresh}`, null, b)).body.status, 'cancelled', 'no moves: aborted');
    assert.strictEqual((await s.call('GET', `/games/${pending}`, null, b)).body.status, 'cancelled');
  } finally {
    s.close();
  }
});

test('limits: too many open invitations', async () => {
  const s = await start();
  try {
    const a = await user(s, 'alice');
    for (let i = 0; i < 5; i += 1) assert.strictEqual((await s.call('POST', '/games', { open: true }, a)).status, 200);
    assert.strictEqual((await s.call('POST', '/games', { open: true }, a)).status, 409);
  } finally {
    s.close();
  }
});
