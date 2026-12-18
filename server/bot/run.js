'use strict';
// Runs KnightBot as its own process (pm2 `knightschool-bot`). Needs BOT_EMAIL, BOT_PASSWORD and BOT_KEY in the env;
// the server must have the same BOT_KEY so the account is marked as a bot.
const { runBot } = require('./bot');

const { BOT_EMAIL, BOT_PASSWORD, BOT_KEY } = process.env;
if (!BOT_EMAIL || !BOT_PASSWORD || !BOT_KEY) {
  console.error('[bot] BOT_EMAIL, BOT_PASSWORD and BOT_KEY are required');
  process.exit(1);
}
runBot({
  base: process.env.BOT_API || 'http://127.0.0.1:3079/v1',
  email: BOT_EMAIL,
  password: BOT_PASSWORD,
  botKey: BOT_KEY,
  log: (...a) => console.log('[bot]', ...a),
});
console.log('[bot] KnightBot is running');
