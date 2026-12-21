// Vercel serverless function: POST /api/chat
// Set ANTHROPIC_API_KEY in Vercel → Project → Settings → Environment Variables.
// Without a key the site still works: the chat falls back to local answers.
import { buildSystemPrompt } from "../src/lib/assistant.js";

const MAX_TURNS = 12;
const MAX_CHARS = 1000;
const DEFAULT_MODEL = "claude-haiku-5-5";
const SYSTEM = buildSystemPrompt();

export default async function handler(req, res) {
  // The chat panel asks this when it opens: is a key set? (It also wakes the function up.)
  if (req.method === "GET") {
    res.setHeader("Cache-Control", "no-store");
    return res.status(200).json({ on: Boolean(process.env.ANTHROPIC_API_KEY) });
  }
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

  const model = process.env.ANTHROPIC_MODEL || DEFAULT_MODEL;
  try {
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "x-api-key": key,
        "anthropic-version": "2023-06-01",
        "content-type": "application/json",
      },
      body: JSON.stringify({
        model,
        max_tokens: 500,
        stream: true,
        // This model thinks before answering by default, which is slow and eats max_tokens.
        ...(model === DEFAULT_MODEL && { thinking: { type: "disabled" } }),
        // The facts are the same every time, so let the API cache them.
        system: [{ type: "text", text: SYSTEM, cache_control: { type: "ephemeral" } }],
        messages,
      }),
    });
    if (!r.ok) return res.status(502).json({ error: `Upstream ${r.status}` });

    // Pass the words on as they arrive, as plain text
    res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store, no-transform", "X-Accel-Buffering": "no" });
    const decoder = new TextDecoder();
    let buf = "";
    for await (const chunk of r.body) {
      buf += decoder.decode(chunk, { stream: true });
      const lines = buf.split("\n");
      buf = lines.pop();
      for (const line of lines) {
        if (!line.startsWith("data:")) continue;
        const ev = JSON.parse(line.slice(5));
        if (ev.type === "content_block_delta" && ev.delta?.type === "text_delta") res.write(ev.delta.text);
      }
    }
    return res.end();
  } catch {
    if (res.headersSent) return res.end();
    return res.status(502).json({ error: "AI request failed" });
  }
}
