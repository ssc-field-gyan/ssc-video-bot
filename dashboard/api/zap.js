// Vercel serverless function: PIN-protected proxy to the Zapier "Dashboard API" workflow.
// Env vars (set in Vercel > Settings > Environment Variables):
//   DASH_PIN   - the PIN people must enter in the dashboard
//   ZAPIER_URL - the workflow trigger URL (keep secret)
const ALLOWED = new Set(["stats", "comments", "reply"]);

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") return res.status(405).json({ ok: false, error: "POST only" });

  let body = req.body;
  if (typeof body === "string") {
    try { body = JSON.parse(body); } catch { body = {}; }
  }
  body = body || {};

  const pin = String(body.pin || "");
  if (!process.env.DASH_PIN || !process.env.ZAPIER_URL) {
    return res.status(500).json({ ok: false, error: "Server not configured: set DASH_PIN and ZAPIER_URL" });
  }
  if (pin !== process.env.DASH_PIN) return res.status(401).json({ ok: false, error: "Wrong PIN" });

  const p = body.payload || {};
  if (!ALLOWED.has(p.action)) return res.status(400).json({ ok: false, error: "Unknown action" });
  const payload = { action: p.action };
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
    const text = await r.text();
    let data;
    try { data = JSON.parse(text); } catch { data = { raw: text.slice(0, 2000) }; }
    return res.status(200).json({ zapierStatus: r.status, data });
  } catch (e) {
    return res.status(502).json({ ok: false, error: "Zapier call failed: " + e.message });
  }
};
