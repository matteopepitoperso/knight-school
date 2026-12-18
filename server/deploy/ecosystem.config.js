// pm2 process for the Knight School game server on the VPS (own folder, own port 3079).
module.exports = {
  apps: [
    {
      name: 'knightschool-server',
      script: 'src/index.js',
      cwd: '/opt/knightschool-server',
      max_memory_restart: '200M',
      env: {
        NODE_ENV: 'production',
        PORT: 3079,
        DB_FILE: '/opt/knightschool-server/data/knightschool.db',
        // Team-wide APNs token key (same Apple team PHMYT9RVCR), copied into keys/ by deploy.sh.
        APNS_KEY_PATH: '/opt/knightschool-server/keys/AuthKey_CSPNABX53F.p8',
        APNS_KEY_ID: 'CSPNABX53F',
        APNS_TEAM_ID: 'PHMYT9RVCR',
        APNS_TOPIC: 'com.matteomajnoni.knightschool',
        APPLE_BUNDLE_ID: 'com.matteomajnoni.knightschool',
        // BOT_KEY marks the KnightBot account as a bot. It comes from /opt/knightschool-server/.env (see deploy.sh); never commit it.
        BOT_KEY: process.env.BOT_KEY,
      },
    },
    {
      name: 'knightschool-bot',
      script: 'bot/run.js',
      cwd: '/opt/knightschool-server',
      max_memory_restart: '150M',
      env: {
        NODE_ENV: 'production',
        BOT_API: 'http://127.0.0.1:3079/v1',
        BOT_EMAIL: process.env.BOT_EMAIL,
        BOT_PASSWORD: process.env.BOT_PASSWORD,
        BOT_KEY: process.env.BOT_KEY,
      },
    },
  ],
};
