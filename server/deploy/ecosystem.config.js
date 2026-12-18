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
      },
    },
  ],
};
