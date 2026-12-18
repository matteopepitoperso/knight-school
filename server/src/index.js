'use strict';
const http = require('http');
const path = require('path');
const { openDb } = require('./db');
const { createApp } = require('./app');
const { createPush } = require('./push');

const PORT = Number(process.env.PORT || 3079);
const DB_FILE = process.env.DB_FILE || path.join(__dirname, '..', 'data', 'knightschool.db');
require('fs').mkdirSync(path.dirname(DB_FILE), { recursive: true });

const db = openDb(DB_FILE);
const { app, attach, sweep } = createApp({ db, push: createPush(db) });
const server = http.createServer(app);
attach(server);
sweep();
setInterval(sweep, 5 * 60e3).unref();
server.listen(PORT, '127.0.0.1', () => console.log(`[knightschool] listening on 127.0.0.1:${PORT}`));
