// Local helper for Spicy Lyric Translator (added 2026-11-30).
// Forwards one endpoint, GET /v1/lyrics/<spotifyTrackId>, from the Spotify page to the
// Spicy Lyrics developer API without an Origin header. Listens on 127.0.0.1 only and
// answers only the Spotify desktop page. The API key is read from the macOS login
// Keychain (service "slt-lyrics-helper", account "spicy-lyrics-api"); it is never sent
// by the page, written to disk by this helper, or logged.
import http from "node:http";
import { execFile } from "node:child_process";

const HOST = "127.0.0.1";
const PORT = Number(process.env.SLT_HELPER_PORT || 47321);
const ALLOWED_ORIGIN = "https://xpui.app.spotify.com";
const UPSTREAM = "https://api.spicylyrics.org/v1/lyrics/";
const TRACK_PATH = /^\/v1\/lyrics\/([A-Za-z0-9]{22})$/;
const KEY_FORMAT = /^sl_pk_[A-Za-z0-9_-]{8,200}$/;
const KEYCHAIN_SERVICE = "slt-lyrics-helper";
const KEYCHAIN_ACCOUNT = "spicy-lyrics-api";
const KEY_CACHE_MS = 5 * 60 * 1000;
let cachedKey = null;
let cachedKeyAt = 0;

function readKeyFromKeychain() {
  if (cachedKey && Date.now() - cachedKeyAt < KEY_CACHE_MS) return Promise.resolve(cachedKey);
  return new Promise((resolve) => {
    execFile("/usr/bin/security", ["find-generic-password", "-s", KEYCHAIN_SERVICE, "-a", KEYCHAIN_ACCOUNT, "-w"], { timeout: 10000 }, (err, stdout) => {
      const key = err ? "" : String(stdout || "").trim();
      if (KEY_FORMAT.test(key)) {
        cachedKey = key;
        cachedKeyAt = Date.now();
        resolve(key);
      } else {
        cachedKey = null;
        resolve(null);
      }
    });
  });
}
const UPSTREAM_TIMEOUT_MS = 20000;

// API limits: 600 / 60 s per key, 30 / 30 s per IP. Stay well under: one request at a
// time, at least 1.1 s apart, at most 25 in any 30 s.
const MIN_GAP_MS = 1100;
const WINDOW_MS = 30000;
const WINDOW_MAX = 25;
const sentAt = [];
let chain = Promise.resolve();

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function waitForSlot() {
  for (;;) {
    const now = Date.now();
    while (sentAt.length && now - sentAt[0] >= WINDOW_MS) sentAt.shift();
    const last = sentAt.length ? sentAt[sentAt.length - 1] : 0;
    const gapWait = last + MIN_GAP_MS - now;
    const windowWait = sentAt.length >= WINDOW_MAX ? sentAt[0] + WINDOW_MS - now : 0;
    const wait = Math.max(0, gapWait, windowWait);
    if (wait === 0) {
      sentAt.push(now);
      return;
    }
    await sleep(wait);
  }
}

function serialized(task) {
  const run = chain.then(task, task);
  chain = run.catch(() => {});
  return run;
}

function log(...parts) {
  console.log(new Date().toISOString(), ...parts);
}

function corsHeaders(origin) {
  if (origin !== ALLOWED_ORIGIN) return {};
  return {
    "Access-Control-Allow-Origin": ALLOWED_ORIGIN,
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Access-Control-Allow-Private-Network": "true",
    "Access-Control-Expose-Headers": "Retry-After",
    "Access-Control-Max-Age": "600",
    Vary: "Origin",
  };
}

function send(res, status, headers, body) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...headers });
  res.end(typeof body === "string" ? body : JSON.stringify(body));
}

const server = http.createServer(async (req, res) => {
  const origin = req.headers.origin || "";
  const cors = corsHeaders(origin);
  const url = new URL(req.url || "/", `http://${HOST}:${PORT}`);

  if (origin !== ALLOWED_ORIGIN) {
    send(res, 403, {}, { error: "forbidden_origin" });
    return;
  }
  if (req.method === "OPTIONS") {
    res.writeHead(204, cors);
    res.end();
    return;
  }
  if (req.method !== "GET") {
    send(res, 405, cors, { error: "method_not_allowed" });
    return;
  }
  if (url.pathname === "/health") {
    const key = await readKeyFromKeychain();
    send(res, 200, cors, { ok: true, service: "slt-lyrics-helper", version: 2, hasKey: Boolean(key) });
    return;
  }
  const match = TRACK_PATH.exec(url.pathname);
  if (!match || url.search) {
    send(res, 404, cors, { error: "not_found" });
    return;
  }
  const key = await readKeyFromKeychain();
  if (!key) {
    send(res, 424, cors, { error: "no_key_in_keychain" });
    return;
  }
  const trackId = match[1];
  try {
    const result = await serialized(async () => {
      await waitForSlot();
      const started = Date.now();
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), UPSTREAM_TIMEOUT_MS);
      try {
        const upstream = await fetch(UPSTREAM + trackId, {
          method: "GET",
          headers: { Authorization: `Bearer ${key}`, Accept: "application/json", "User-Agent": "slt-lyrics-helper/1" },
          signal: controller.signal,
          redirect: "error",
        });
        const text = await upstream.text();
        if (upstream.status === 401 || upstream.status === 403) cachedKey = null;
        log("GET", trackId, upstream.status, `${Date.now() - started}ms`);
        return { status: upstream.status, text, retryAfter: upstream.headers.get("retry-after") };
      } finally {
        clearTimeout(timer);
      }
    });
    const headers = { ...cors };
    if (result.retryAfter) headers["Retry-After"] = result.retryAfter;
    send(res, result.status, headers, result.text || "{}");
  } catch (err) {
    log("GET", trackId, "upstream error", err?.name === "AbortError" ? "timeout" : err?.message || "error");
    send(res, 502, cors, { error: "upstream_unreachable" });
  }
});

server.listen(PORT, HOST, () => log(`slt-lyrics-helper listening on http://${HOST}:${PORT}`));
