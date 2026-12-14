// Vercel serverless function: POST /api/chat
// Set ANTHROPIC_API_KEY in Vercel → Project → Settings → Environment Variables.
// Without a key the site still works: the chat falls back to local answers.
import { buildSystemPrompt } from "../src/lib/assistant.js";

const MAX_TURNS = 12;
const MAX_CHARS = 1000;

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Use POST" });

  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return res.status(503).json({ error: "AI not configured" });

  const raw = Array.isArray(req.body?.messages) ? req.body.messages : [];

  // Keep only valid turns, trim length, merge same-role neighbours, start with a user turn.
  const messages = [];
  for (const m of raw.slice(-MAX_TURNS)) {
    if (!["user", "assistant"].includes(m?.role) || typeof m.content !== "string") continue;
    const content = m.content.slice(0, MAX_CHARS).trim();
    if (!content) continue;
    const prev = messages[messages.length - 1];
    if (prev && prev.role === m.role) prev.content += "\n" + content;
    else messages.push({ role: m.role, content });
  }
  while (messages.length && messages[0].role !== "user") messages.shift();
  if (!messages.length) return res.status(400).json({ error: "No question" });

  try {
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "x-api-key": key,
        "anthropic-version": "2023-06-01",
        "content-type": "application/json",
      },
      body: JSON.stringify({
        model: process.env.ANTHROPIC_MODEL || "claude-haiku-5-5",
        max_tokens: 400,
        system: buildSystemPrompt(),
        messages,
      }),
    });
    if (!r.ok) return res.status(502).json({ error: `Upstream ${r.status}` });
    const data = await r.json();
    const reply = (data.content || []).filter((b) => b.type === "text").map((b) => b.text).join("").trim();
    return res.status(200).json({ reply });
  } catch {
    return res.status(502).json({ error: "AI request failed" });
  }
}
