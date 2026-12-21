import { useMemo, useState } from "react";
import { profile } from "../data/profile.js";
import SplitHeading from "./SplitHeading.jsx";

/* "Ask your AI how I'd fit": builds one honest question about Shubh from profile.js,
   then opens it in ChatGPT or Claude, both pre-filled via ?q=. The question is also
   copied on click, in case the link can't fill it in. The visitor's own AI answers. */

const linkOf = (label) => profile.socials.find((s) => s.label === label)?.url;

function buildPrompt({ company, role }, siteUrl) {
  const p = profile;
  const who = company.trim() ? `at ${company.trim()}` : "at my company";
  const forRole = role.trim() ? ` for a ${role.trim()} role` : "";
  const hacks = p.hackathons.map((h) => `${h.name} (${h.result})`).join(", ");
  const projects = p.projects
    .map((x) => `${x.title}: ${x.tagline.replace(/\.$/, "")} (${x.stack.slice(0, 4).join(", ")})`)
    .join("; ");
  const links = [siteUrl && `portfolio ${siteUrl}`, `GitHub ${linkOf("GitHub")}`, `LinkedIn ${linkOf("LinkedIn")}`]
    .filter(Boolean)
    .join(", ");

  return [
    `I'm hiring ${who}${forRole}. How would ${p.name} fit into our team?`,
    `His links: ${links}.`,
    `Summary: ${p.education.degree} student at ${p.education.school}. Was co-founder & CTO of the healthtech startup EvoDoc (Mar–Dec 2026), where he built the complete backend and pipeline; it was pre-incubated at SRM BioNEST. Hackathons: ${hacks}. Projects: ${projects}. Also completed the AICTE–EduSkills Gen AI virtual internship (AWS Academy).`,
    `Please give me: where he would add value, a role or team that fits him, his strengths, the gaps I should probe in an interview, and three interview questions. Be honest and specific.`,
  ].join("\n\n");
}

const AIS = [
  {
    id: "chatgpt",
    name: "ChatGPT",
    note: "Opens with the question filled in",
    href: (q) => `https://chatgpt.com/?hints=search&q=${encodeURIComponent(q)}`,
  },
  {
    id: "claude",
    name: "Claude",
    note: "Opens with the question filled in",
    href: (q) => `https://claude.ai/new?q=${encodeURIComponent(q)}`,
  },
];

export default function FitCheck() {
  const [form, setForm] = useState({ company: "", role: "" });
  const [status, setStatus] = useState("");
  const siteUrl = typeof window !== "undefined" && /^https?:/.test(window.location.origin) && !/localhost|127\.0\.0\.1/.test(window.location.origin)
    ? window.location.origin
    : "";
  const prompt = useMemo(() => buildPrompt(form, siteUrl), [form, siteUrl]);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  // Copy inside the click itself (browsers only allow it there); the link opens the AI as normal.
  const copy = (ai) => {
    navigator.clipboard?.writeText(prompt).then(
      () => setStatus(ai ? `Question copied. If ${ai} hasn't filled it in, paste it with Ctrl+V or ⌘V.` : "Question copied."),
      () => setStatus(ai ? `${ai} is opening. If the question isn't there, copy it from "See the question" below.` : "Copy was blocked. Select the text and copy it yourself.")
    );
  };

  return (
    <section className="section fit" id="ask-your-ai">
      <div className="wrap">
        <div className="fit-card">
          <div className="fit-head">
            <p className="fit-kicker">
              <span className="fit-spark" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d="M12 3c.6 4.3 1.9 6.2 6 7-4.1.8-5.4 2.7-6 7-.6-4.3-1.9-6.2-6-7 4.1-.8 5.4-2.7 6-7ZM19 15c.3 1.8.9 2.6 2.5 3-1.6.4-2.2 1.2-2.5 3-.3-1.8-.9-2.6-2.5-3 1.6-.4 2.2-1.2 2.5-3Z" /></svg>
              </span>
              A second opinion
            </p>
            <SplitHeading text="Ask your AI how I'd fit." />
            <p className="fit-sub">
              Don't take my word for it. Tell your own AI about your company and let it weigh me up, strengths and gaps included.
            </p>
          </div>

          <div className="fit-body">
            <div className="fit-fields">
              <label>
                <span className="fit-lab">Your company <em>optional</em></span>
                <input value={form.company} onChange={set("company")} placeholder="e.g. Razorpay" autoComplete="organization" maxLength={80} />
              </label>
              <label>
                <span className="fit-lab">The role <em>optional</em></span>
                <input value={form.role} onChange={set("role")} placeholder="e.g. frontend intern" maxLength={80} />
              </label>
            </div>

            <div className="fit-ais">
              {AIS.map((ai, i) => (
                <a key={ai.id} className={`fit-ai ${ai.id}`} href={ai.href(prompt)} target="_blank" rel="noreferrer"
                  onClick={() => copy(ai.name)}>
                  <span className="fit-num">0{i + 1}</span>
                  <span className="fit-name">Ask {ai.name}</span>
                  <span className="fit-note">{ai.note}</span>
                  <svg className="fit-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
                </a>
              ))}
            </div>

            <p className="fit-status" role="status">{status}</p>

            <details className="fit-prompt">
              <summary>See the question</summary>
              <pre data-lenis-prevent>{prompt}</pre>
              <button type="button" className="fit-copy" onClick={() => copy("")}>Copy question</button>
            </details>
          </div>
        </div>
      </div>
    </section>
  );
}
