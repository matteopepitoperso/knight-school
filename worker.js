// The server for Knight School: sign-in, saved profile and history.
// Static files come from the assets binding; /api and /auth go through here.

import { createFreebuffAuth, isSameOriginRequest } from "@freebuff/auth";

let auth = null;
let schemaReady = false;

function instance(env) {
  if (!auth) {
    auth = createFreebuffAuth({
      clientId: env.FREEBUFF_CLIENT_ID,
      issuer: env.FREEBUFF_ISSUER,
      baseUrl: env.APP_ORIGIN,
    });
  }
  return auth;
}

async function ensureSchema(env) {
  if (schemaReady) return;
  await env.DB.prepare(
    "CREATE TABLE IF NOT EXISTS profiles (sub TEXT PRIMARY KEY, state TEXT NOT NULL, updated_at INTEGER NOT NULL)"
  ).run();
  schemaReady = true;
}

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "private, no-store" },
  });
}

const MAX_STATE_BYTES = 200_000;

export default {
  fetch(request, env) {
    const signedIn = instance(env);

    return signedIn.wrap(async (req) => {
      const url = new URL(req.url);
      const path = url.pathname;

      if (!path.startsWith("/api/")) return env.ASSETS.fetch(req);

      if (path === "/api/me") {
        const user = await signedIn.getUser(req);
        if (!user) return json({ error: "Sign in required" }, 401);
        return json({ user: { sub: user.sub, name: user.name ?? null, email: user.email ?? null } });
      }

      if (path === "/api/state") {
        const user = await signedIn.getUser(req);
        if (!user) return json({ error: "Sign in required" }, 401);

        await ensureSchema(env);

        if (req.method === "GET") {
          const row = await env.DB.prepare("SELECT state, updated_at FROM profiles WHERE sub = ?")
            .bind(user.sub)
            .first();
          if (!row) return json({ state: null, updatedAt: 0 });
          let parsed = null;
          try {
            parsed = JSON.parse(row.state);
          } catch {
            parsed = null;
          }
          return json({ state: parsed, updatedAt: row.updated_at });
        }

        if (req.method === "PUT") {
          if (!isSameOriginRequest(req, env.APP_ORIGIN)) {
            return json({ error: "Bad origin" }, 403);
          }
          let body;
          try {
            body = await req.json();
          } catch {
            return json({ error: "Bad request" }, 400);
          }
          if (!body || typeof body.state !== "object" || body.state === null) {
            return json({ error: "Bad request" }, 400);
          }

          const text = JSON.stringify(body.state);
          if (new TextEncoder().encode(text).length > MAX_STATE_BYTES) {
            return json({ error: "State too large" }, 413);
          }

          const updatedAt = Number(body.state.updatedAt) || Date.now();
          await env.DB.prepare(
            "INSERT INTO profiles (sub, state, updated_at) VALUES (?, ?, ?) " +
              "ON CONFLICT(sub) DO UPDATE SET state = excluded.state, updated_at = excluded.updated_at"
          )
            .bind(user.sub, text, updatedAt)
            .run();
          return json({ ok: true, updatedAt });
        }

        return json({ error: "Method not allowed" }, 405);
      }

      return json({ error: "Not found" }, 404);
    })(request, env);
  },
};
