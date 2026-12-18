'use strict';
// APNs via the team's token key (one key serves every app of the team). Disabled when the env is missing.
const TOPIC = process.env.APNS_TOPIC || 'com.matteomajnoni.knightschool';

function createPush(db) {
  const { APNS_KEY_PATH, APNS_KEY_ID, APNS_TEAM_ID } = process.env;
  let providers = null;
  if (APNS_KEY_PATH && APNS_KEY_ID && APNS_TEAM_ID) {
    const apn = require('@parse/node-apn');
    const token = { key: APNS_KEY_PATH, keyId: APNS_KEY_ID, teamId: APNS_TEAM_ID };
    providers = {
      sandbox: new apn.Provider({ token, production: false }),
      production: new apn.Provider({ token, production: true }),
    };
    console.log('[push] APNs enabled');
  } else {
    console.log('[push] APNs disabled (missing APNS_* env)');
  }

  return async function send(userId, body, data = {}) {
    if (!providers) return;
    const apn = require('@parse/node-apn');
    const devices = db.prepare('SELECT token, env FROM devices WHERE user_id = ?').all(userId);
    for (const d of devices) {
      const note = new apn.Notification();
      note.topic = TOPIC;
      note.alert = { title: 'Knight School', body };
      note.sound = 'default';
      note.pushType = 'alert';
      note.payload = data;
      if (data.badge !== undefined) note.badge = data.badge;
      try {
        const res = await providers[d.env === 'sandbox' ? 'sandbox' : 'production'].send(note, d.token);
        for (const f of res.failed || []) {
          const reason = f.response && f.response.reason;
          console.warn(`[push] failed user=${userId} reason=${reason || f.error}`);
          if (reason === 'BadDeviceToken' || reason === 'Unregistered') {
            db.prepare('DELETE FROM devices WHERE token = ?').run(d.token);
          }
        }
      } catch (err) {
        console.warn('[push] error', err.message);
      }
    }
  };
}

module.exports = { createPush };
