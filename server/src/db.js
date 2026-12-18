'use strict';
const Database = require('better-sqlite3');

function openDb(file) {
  const db = new Database(file);
  db.pragma('journal_mode = WAL');
  db.pragma('foreign_keys = ON');
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      email TEXT UNIQUE,
      password_hash TEXT,
      apple_sub TEXT UNIQUE,
      username TEXT UNIQUE COLLATE NOCASE,
      rating INTEGER NOT NULL DEFAULT 1000,
      wins INTEGER NOT NULL DEFAULT 0,
      losses INTEGER NOT NULL DEFAULT 0,
      draws INTEGER NOT NULL DEFAULT 0,
      bot INTEGER NOT NULL DEFAULT 0, -- 1: a house bot (KnightBot), shown as a bot in the app
      created_at INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS sessions (
      token TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      created_at INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS devices (
      token TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      env TEXT NOT NULL DEFAULT 'production',
      updated_at INTEGER NOT NULL
    );
    -- One row per game. Before it starts: creator_id waits for an opponent (a named friend, a code, or any
    -- player when open = 1). When it starts the seats are fixed in white_id / black_id.
    CREATE TABLE IF NOT EXISTS games (
      id TEXT PRIMARY KEY,
      status TEXT NOT NULL,              -- invited | playing | finished | declined | cancelled
      creator_id TEXT,
      opponent_id TEXT,                  -- the invited friend, or whoever accepted
      creator_color TEXT NOT NULL DEFAULT 'random', -- white | black | random
      open INTEGER NOT NULL DEFAULT 0,   -- 1: listed as an open seek
      code TEXT UNIQUE,                  -- share code for a link invite
      days INTEGER NOT NULL DEFAULT 3,   -- days per move
      white_id TEXT,
      black_id TEXT,
      white_rating INTEGER,
      black_rating INTEGER,
      moves TEXT NOT NULL DEFAULT '',    -- SAN, space separated
      fen TEXT,
      turn TEXT,                         -- w | b
      result TEXT,                       -- 1-0 | 0-1 | 1/2-1/2
      reason TEXT,
      draw_offer_by TEXT,
      deadline INTEGER,
      warned INTEGER NOT NULL DEFAULT 0,
      created_at INTEGER NOT NULL,
      updated_at INTEGER NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_games_creator ON games(creator_id);
    CREATE INDEX IF NOT EXISTS idx_games_opponent ON games(opponent_id);
    CREATE INDEX IF NOT EXISTS idx_games_white ON games(white_id);
    CREATE INDEX IF NOT EXISTS idx_games_black ON games(black_id);
    CREATE INDEX IF NOT EXISTS idx_games_open ON games(open, status);
  `);
  return db;
}

module.exports = { openDb };
