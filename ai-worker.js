// Kyari AI plant doctor: Cloudflare Worker (free plan + Workers AI free allowance).
// Paste this whole file into your Worker in the Cloudflare dashboard. See SETUP-AI.md.

const ALLOWED_ORIGINS = [
  "https://saniah-28.github.io/", // <-- change to your GitHub Pages address (no /kyari at the end)
];
const MODEL = "@cf/meta/llama-3.1-8b-instruct";
const hits = new Map(); // simple per-visitor limit: 12 questions per 10 minutes

function cors(origin) {
  const ok = ALLOWED_ORIGINS.includes(origin);
  return {
    "Access-Control-Allow-Origin": ok ? origin : ALLOWED_ORIGINS[0],
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Vary": "Origin",
  };
}
const json = (data, status, headers) =>
  new Response(JSON.stringify(data), { status, headers: { ...headers, "Content-Type": "application/json" } });
const clean = (v, n) => String(v || "").replace(/[\u0000-\u001f]/g, " ").slice(0, n);

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const h = cors(origin);
    if (request.method === "OPTIONS") return new Response(null, { headers: h });
    if (request.method !== "POST") return json({ error: "POST only" }, 405, h);
    if (!ALLOWED_ORIGINS.includes(origin)) return json({ error: "Not allowed" }, 403, h);

    const ip = request.headers.get("CF-Connecting-IP") || "x";
    const now = Date.now();
    const list = (hits.get(ip) || []).filter((t) => now - t < 600000);
    if (list.length >= 12) return json({ error: "Too many questions, try again soon" }, 429, h);
    list.push(now); hits.set(ip, list);

    let body;
    try { body = await request.json(); } catch { return json({ error: "Bad request" }, 400, h); }
    const question = clean(body.question, 400);
    const symptoms = Array.isArray(body.symptoms) ? body.symptoms.slice(0, 8).map((s) => clean(s, 60)) : [];
    if (!question && !symptoms.length) return json({ error: "Empty question" }, 400, h);

    const system =
      "You are Kyari's plant doctor: a practical, friendly home-garden expert for gardeners in Pakistan. " +
      "Only answer questions about plants, gardening, soil, pests and plant care. If the question is about anything else, " +
      "politely say you can only help with plants. Answer in plain text, no markdown symbols, under 150 words: " +
      "the most likely cause first, then 3 short numbered steps using things easy to buy in Pakistan, " +
      "then one line on when to suspect something else. If the user writes in Roman Urdu, you may reply in simple English.";
    const user =
      `City: ${clean(body.city, 40) || "unknown"}. Month: ${clean(body.month, 20) || "unknown"}. ` +
      `Plant: ${clean(body.plant, 40) || "not specified"}. Signs noticed: ${symptoms.join("; ") || "none"}.\n` +
      `Question: ${question || "(none)"}`;

    try {
      const out = await env.AI.run(MODEL, {
        messages: [{ role: "system", content: system }, { role: "user", content: user }],
        max_tokens: 320,
      });
      return json({ answer: (out && out.response) || "" }, 200, h);
    } catch (e) {
      return json({ error: "AI is unavailable right now" }, 503, h);
    }
  },
};
