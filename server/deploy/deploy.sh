#!/bin/bash
# Deploys the Knight School game server to the VPS at https://knightschool.matteomajnoni.com.
# Run from the repo root on the Mac (needs SSH to the VPS and the DNS record, both the owner's to authorise):
#   ./server/deploy/deploy.sh
# Idempotent. Never touches the other apps' processes (PaceNotes, STRATTEO, Invasion): own folder, port, pm2 name,
# nginx site and certificate.
set -euo pipefail
HOST=${KNIGHTSCHOOL_HOST:-root@204.168.223.25}
DOMAIN=knightschool.matteomajnoni.com
cd "$(dirname "$0")/.."

echo "==> Syncing code to $HOST:/opt/knightschool-server"
ssh "$HOST" "mkdir -p /opt/knightschool-server/data /opt/knightschool-server/keys && chmod 700 /opt/knightschool-server/keys && \
  (cp -n /opt/stratteo/keys/AuthKey_CSPNABX53F.p8 /opt/knightschool-server/keys/ 2>/dev/null || \
   cp -n /opt/sport-tracker/backend/AuthKey_CSPNABX53F.p8 /opt/knightschool-server/keys/ 2>/dev/null || true); \
  chmod 600 /opt/knightschool-server/keys/*.p8 2>/dev/null || true"
rsync -az --delete --exclude node_modules --exclude data --exclude keys --exclude .env --exclude test ./ "$HOST:/opt/knightschool-server/"

# One-time, on the server: /opt/knightschool-server/.env holds BOT_KEY, BOT_EMAIL and BOT_PASSWORD (chmod 600, never in git).
echo "==> Installing dependencies and (re)starting the pm2 process"
ssh "$HOST" "cd /opt/knightschool-server && npm ci --omit=dev --no-audit --no-fund && set -a; [ -f .env ] && . ./.env; set +a; pm2 startOrReload deploy/ecosystem.config.js --update-env && pm2 save"

echo "==> nginx site + certificate for $DOMAIN"
ssh "$HOST" DOMAIN="$DOMAIN" bash -s <<'REMOTE'
set -euo pipefail
SITE=/etc/nginx/sites-available/knightschool
if [ ! -f "$SITE" ]; then
  cp /opt/knightschool-server/deploy/knightschool.site.conf "$SITE"
  ln -sf "$SITE" /etc/nginx/sites-enabled/knightschool
  nginx -t && systemctl reload nginx
fi
if [ ! -d "/etc/letsencrypt/live/$DOMAIN" ]; then
  certbot --nginx -d "$DOMAIN" --non-interactive --agree-tos --redirect --keep-until-expiring
fi
nginx -t && systemctl reload nginx
REMOTE

echo "==> Smoke test (must be the server's own JSON, not just HTTP 200)"
sleep 1
curl -fsS "https://$DOMAIN/v1/health" | grep -q '"ok":true' && echo "Knight School server is live at https://$DOMAIN"
