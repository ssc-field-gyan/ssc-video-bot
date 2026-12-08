// Vercel serverless function: PIN-protected bridge to the Zapier "Dashboard API" workflow.
// The Zapier trigger URL is asynchronous (it never returns the run output), so:
//   1. dashboard -> POST {pin, payload}      -> we start the Zapier run with a jobId + callback URL
//   2. Zapier    -> POST {cb, jobId, token, result} back here when the run is done
//   3. dashboard -> POST {pin, poll: jobId}  -> we return the stored result (or {pending:true})
// Env vars: DASH_PIN (required), ZAPIER_URL (required),
//   UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN (optional but recommended: durable job store;
//   without them results are kept in memory of the warm serverless instance).
const crypto = require("crypto");
const ALLOWED = new Set(["stats", "comments", "reply"]);
const mem = globalThis.__jobs || (globalThis.__jobs = new Map());

const tokenFor = (id) =>
  crypto.createHmac("sha256", String(process.env.DASH_PIN)).update("cb:" + id).digest("hex");

async function upstash(cmd) {
  const r = await fetch(process.env.UPSTASH_REDIS_REST_URL, {
    method: "POST",
    headers: { Authorization: "Bearer " + process.env.UPSTASH_REDIS_REST_TOKEN },
    body: JSON.stringify(cmd),
  });
  return (await r.json()).result;
}
const hasKV = () => !!(process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN);

async function saveJob(id, val) {
  const s = JSON.stringify(val);
  if (hasKV()) return upstash(["SET", "job:" + id, s, "EX", "600"]);
  mem.set(id, s);
  if (mem.size > 50) mem.delete(mem.keys().next().value);
}
async function loadJob(id) {
  const s = hasKV() ? await upstash(["GET", "job:" + id]) : mem.get(id);
  return s ? JSON.parse(s) : null;
}

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") return res.status(405).json({ ok: false, error: "POST only" });

  let body = req.body;
  if (typeof body === "string") {
    try { body = JSON.parse(body); } catch { body = {}; }
  }
  body = body || {};

  if (!process.env.DASH_PIN || !process.env.ZAPIER_URL) {
    return res.status(500).json({ ok: false, error: "Server not configured: set DASH_PIN and ZAPIER_URL" });
  }

  // Callback from Zapier
  if (body.cb) {
    const id = String(body.jobId || "");
    const given = String(body.token || "");
    const want = tokenFor(id);
    if (!id || given.length !== want.length || !crypto.timingSafeEqual(Buffer.from(given), Buffer.from(want))) {
      return res.status(401).json({ ok: false, error: "bad token" });
    }
    await saveJob(id, { done: true, result: body.result ?? null });
    return res.status(200).json({ ok: true });
  }

  if (String(body.pin || "") !== process.env.DASH_PIN) return res.status(401).json({ ok: false, error: "Wrong PIN" });

  // Poll for a result
  if (body.poll) {
    const j = await loadJob(String(body.poll));
    if (!j) return res.status(200).json({ pending: true });
    return res.status(200).json({ pending: false, result: j.result });
  }

  // Start a job
  const p = body.payload || {};
  if (!ALLOWED.has(p.action)) return res.status(400).json({ ok: false, error: "Unknown action" });
  const jobId = crypto.randomBytes(12).toString("hex");
  const proto = req.headers["x-forwarded-proto"] || "https";
  const payload = {
    action: p.action,
    jobId,
    cbToken: tokenFor(jobId),
    cbUrl: `${proto}://${req.headers["x-forwarded-host"] || req.headers.host}/api/zap`,
  };
  if (p.action === "reply") {
    payload.platform = String(p.platform || "");
    payload.commentId = String(p.commentId || "");
    payload.text = String(p.text || "").slice(0, 500);
  }

  try {
    const r = await fetch(process.env.ZAPIER_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!r.ok) return res.status(502).json({ ok: false, error: "Zapier returned " + r.status });
    return res.status(200).json({ started: true, jobId });
  } catch (e) {
    return res.status(502).json({ ok: false, error: "Zapier call failed: " + e.message });
  }
};
