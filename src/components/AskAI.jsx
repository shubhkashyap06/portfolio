import { memo, useEffect, useRef, useState } from "react";
import { profile } from "../data/profile.js";
import { getReply, warmUp } from "../lib/assistant.js";
import { prefersReducedMotion } from "../hooks";
import { navigate } from "../lib/router.jsx";
import { shatterClose } from "../lib/shatter.js";

/* Replies may contain [label](url) links and **bold**; `shown` reveals them as they type. */
const TOKEN = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g;
function parse(text) {
  const out = [];
  let i = 0;
  for (const m of text.matchAll(TOKEN)) {
    if (m.index > i) out.push({ t: text.slice(i, m.index) });
    out.push(m[1] ? { t: m[1], href: m[2] } : { t: m[3], bold: true });
    i = m.index + m[0].length;
  }
  if (i < text.length) out.push({ t: text.slice(i) });
  return out;
}
/* While a reply streams in, hide a link or bold that hasn't fully arrived yet */
const tidy = (t) => t.replace(/\[([^\]]*)(\]\([^)]*|\]?)$/, "$1").replace(/\*\*([^*]*)\*?$/, (m, w, i) => ((t.slice(0, i).match(/\*\*/g) || []).length % 2 ? m : w));
const plainLength = (text) => parse(text).reduce((n, s) => n + s.t.length, 0);

function Message({ text, shown, onInternal }) {
  let left = shown ?? Infinity;
  return parse(text).map((seg, i) => {
    if (left <= 0) return null;
    const t = seg.t.slice(0, left);
    left -= seg.t.length;
    if (seg.bold) return <b key={i}>{t}</b>;
    if (!seg.href) return <span key={i}>{t}</span>;
    const internal = seg.href.startsWith("/") && !seg.href.includes(".html");
    return internal ? (
      <a key={i} href={seg.href} onClick={(e) => { e.preventDefault(); onInternal(seg.href); }}>{t}</a>
    ) : (
      <a key={i} href={seg.href} target={seg.href.startsWith("mailto:") || seg.href.startsWith("/") ? undefined : "_blank"} rel="noreferrer">{t}</a>
    );
  });
}

/* Memoised, so only the reply being written re-renders, not the whole chat */
const Row = memo(function Row({ m, onInternal }) {
  return (
    <div className={`msg ${m.role}`}>
      {m.role === "assistant" && <p className="msg-who">Assistant</p>}
      <p className="msg-text">{m.role === "assistant" ? <Message text={m.content} shown={m.shown} onInternal={onInternal} /> : m.content}</p>
    </div>
  );
});

export default function AskAI({ open, setOpen }) {
  const [messages, setMessages] = useState([{ role: "assistant", content: profile.assistant.greeting }]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [snap, setSnap] = useState(false);
  const panelRef = useRef(null);
  const listRef = useRef(null);
  const inputRef = useRef(null);
  const reveal = useRef(0);
  const internal = useRef(null);
  const onInternal = useRef((href) => internal.current(href)).current;

  // Close like the menu: letters fall, then the card shrinks away
  const close = (after) => {
    if (!open) return after?.();
    shatterClose(panelRef.current, {
      onDone: () => {
        setSnap(true);
        setOpen(false);
        requestAnimationFrame(() => requestAnimationFrame(() => setSnap(false)));
        after?.();
      },
    });
  };

  internal.current = (href) => close(() => navigate(href));

  useEffect(() => () => cancelAnimationFrame(reveal.current), []);
  useEffect(() => {
    if (!open) return;
    warmUp();
    // on phones, don't throw the keyboard over the suggestions
    if (window.matchMedia("(pointer: fine)").matches) setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 60);
  }, [open]);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && open && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  // The hero has its own "Ask my AI" button, so the floating one appears after it
  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, busy]);

  const send = async (text) => {
    const q = text.trim();
    if (!q || busy) return;
    cancelAnimationFrame(reveal.current); // asked again mid-reply: finish the last one at once
    const history = [...messages.map(({ role, content }) => ({ role, content })), { role: "user", content: q }];
    const show = (content, shown) => setMessages([...history, { role: "assistant", content, shown }]);
    setMessages(history);
    setInput("");
    setBusy(true);
    let streamed = false;
    const reply = await getReply(history, (soFar) => { streamed = true; show(tidy(soFar)); });
    setBusy(false);
    if (streamed || prefersReducedMotion()) return show(reply);

    // Quick reveal: under half a second however long the reply is
    const total = plainLength(reply), ms = Math.min(420, 140 + total * 0.8), t0 = performance.now();
    const step = (now) => {
      const n = Math.ceil(total * Math.min(1, Math.max(0.05, (now - t0) / ms)));
      show(reply, n >= total ? undefined : n);
      if (n < total) reveal.current = requestAnimationFrame(step);
    };
    step(t0);
  };

  const showSuggestions = messages.length === 1;

  return (
    <>
      <button className={`ask-fab ${open || !pastHero ? "hide" : ""}`} onClick={() => setOpen(true)} aria-label="Open AI assistant">
        <svg viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4z" /></svg>
        <span className="fab-label">Ask AI</span>
      </button>

      <div ref={panelRef} className={`ask-panel ${open ? "open" : ""} ${snap ? "snap" : ""}`} role="dialog" aria-modal="false" aria-label="AI assistant" inert={!open}>
        <div className="ask-head">
          <span className="ask-avatar">{profile.initials}</span>
          <div>
            <p className="ask-title">{profile.name}'s AI</p>
            <p className="ask-sub">Journey, projects and availability</p>
          </div>
          <button className="icon-btn" onClick={() => close()} aria-label="Close assistant">
            <svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18" /></svg>
          </button>
        </div>

        <div className="ask-list" ref={listRef} data-lenis-prevent data-keep-scroll aria-live="polite" aria-busy={busy || messages.at(-1).shown !== undefined}>
          {messages.map((m, i) => <Row key={i} m={m} onInternal={onInternal} />)}
          {busy && messages.at(-1).role === "user" && (
            <div className="msg assistant">
              <p className="msg-who">Assistant</p>
              <p className="typing"><span /><span /><span /></p>
            </div>
          )}
          {showSuggestions && (
            <div className="suggestions">
              {profile.assistant.suggestions.map((s) => (
                <button key={s} onClick={() => send(s)}>{s}</button>
              ))}
            </div>
          )}
        </div>

        <form className="ask-input" onSubmit={(e) => { e.preventDefault(); send(input); }}>
          <input ref={inputRef} value={input} onChange={(e) => setInput(e.target.value)}
            placeholder={`Ask about ${profile.name}…`} maxLength={500} aria-label="Your question" />
          <button type="submit" disabled={!input.trim() || busy} aria-label="Send">
            <svg viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6" /></svg>
          </button>
        </form>
        <p className="ask-note">AI can make mistakes. Confirm details by email.</p>
      </div>
    </>
  );
}
