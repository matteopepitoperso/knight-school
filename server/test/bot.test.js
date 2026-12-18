'use strict';
const test = require('node:test');
const assert = require('node:assert');
const http = require('http');
const { Chess } = require('chess.js');
const { openDb } = require('../src/db');
const { createApp } = require('../src/app');
const { chooseMove } = require('../src/botplay');
const { runBot } = require('../bot/bot');

test('chooseMove: plays mate in one, takes a free queen, always legal', () => {
  const mate = new Chess('k7/8/1K6/8/8/8/8/7R w - - 0 1');
  assert.deepStrictEqual(pick(chooseMove(mate)), { from: 'h1', to: 'h8' });

  const free = new Chess('7k/8/8/3q4/8/8/8/3RK3 w - - 0 1');
  assert.deepStrictEqual(pick(chooseMove(free, () => 0.9)), { from: 'd1', to: 'd5' });

  // a whole game against itself: every move must be legal and the game must make progress
  const chess = new Chess();
  let seed = 7;
  const random = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let ply = 0; ply < 60 && !chess.isGameOver(); ply += 1) {
    const move = chooseMove(chess, random);
    assert.ok(move, 'a move exists');
    chess.move(move); // throws if illegal
  }
  assert.strictEqual(chooseMove(new Chess('7k/5Q2/6K1/8/8/8/8/8 b - - 0 1')), null, 'no move when stalemated');
});

const pick = (m) => ({ from: m.from, to: m.to });

test('KnightBot is marked as a bot, accepts a challenge and answers a move', async () => {
  const db = openDb(':memory:');
  const { app, attach } = createApp({ db, botKey: 'secret-key' });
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
  const bot = runBot({ base, email: 'bot@x.io', password: 'bot-password', botKey: 'secret-key', delay: [10, 30], pollMs: 40 });
  try {
    const alice = (await call('POST', '/auth/register', { email: 'a@x.io', password: 'password1', username: 'alice', botKey: 'wrong' })).body;
    assert.strictEqual(alice.user.bot, false, 'a wrong key does not make a bot');
    await wait(300); // the bot signs in
    assert.deepStrictEqual((await call('GET', '/users/search?q=Knight', null, alice.token)).body.map((u) => [u.username, u.bot, u.rating]), [['KnightBot', true, 800]]);

    const created = (await call('POST', '/games', { opponent: 'KnightBot', color: 'white' }, alice.token)).body;
    await waitFor(async () => (await call('GET', `/games/${created.id}`, null, alice.token)).body.status === 'playing');
    const game = (await call('GET', `/games/${created.id}`, null, alice.token)).body;
    assert.strictEqual(game.opponent.bot, true);
    assert.strictEqual(game.mySide, 'w');

    assert.strictEqual((await call('POST', `/games/${created.id}/move`, { from: 'e2', to: 'e4', ply: 0 }, alice.token)).status, 200);
    await waitFor(async () => (await call('GET', `/games/${created.id}`, null, alice.token)).body.ply >= 2);
    const after = (await call('GET', `/games/${created.id}`, null, alice.token)).body;
    assert.strictEqual(after.yourTurn, true, 'the bot answered');
  } finally {
    bot.stop();
    server.close();
    server.closeAllConnections();
  }
});

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
async function waitFor(fn, ms = 4000) {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    if (await fn()) return;
    await wait(40);
  }
  assert.fail('timed out');
}
