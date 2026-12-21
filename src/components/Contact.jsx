import { useState } from "react";
import { profile } from "../data/profile.js";
import SplitHeading from "./SplitHeading.jsx";

const ICONS = {
  LinkedIn: <path d="M6.5 9.5v8M6.5 6.5v.01M10.5 17.5v-4.5a2.5 2.5 0 0 1 5 0v4.5M10.5 9.5v8M3.5 3.5h17v17h-17z" />,
  GitHub: <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />,
};
export const SocialIcon = ({ label }) => <svg viewBox="0 0 24 24" aria-hidden="true">{ICONS[label] ?? <circle cx="12" cy="12" r="8" />}</svg>;

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [error, setError] = useState("");
  const [draft, setDraft] = useState(null);
  const [copied, setCopied] = useState("");

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const { name, email, message } = form;
    if (!name.trim() || !message.trim() || !/^\S+@\S+\.\S+$/.test(email)) {
      setError("Add your name, a valid email and a message, then try again.");
      return;
    }
    setError("");
    setDraft({ subject: `Hello from ${name.trim()}`, body: `${message.trim()}\n\n— ${name.trim()} (${email.trim()})` });
  };

  const mailto = draft && `mailto:${profile.email}?subject=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(draft.body)}`;

  const copy = async (what, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(what);
      setTimeout(() => setCopied(""), 1800);
    } catch {
      setError("Copy was blocked. Select the text and copy it yourself.");
    }
  };

  return (
    <section className="section talk" id="contact">
      <div className="wrap talk-grid">
        <div className="talk-left">
          <SplitHeading text="Let's talk." />
          <p className="talk-sub">Whether it's an internship, a hackathon team or a freelance project, my inbox is open.</p>
          <div className="talk-mail">
            <a href={`mailto:${profile.email}`}>{profile.email}<svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9" /></svg></a>
            <button className="talk-copy" onClick={() => copy("email", profile.email)} aria-label="Copy email address">
              {copied === "email" ? <svg viewBox="0 0 24 24"><path d="m5 12 5 5 9-10" /></svg> : <svg viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3" /></svg>}
            </button>
          </div>
          <div className="talk-socials">
            {profile.socials.map((s) => (
              <a key={s.label} href={s.url} target="_blank" rel="noreferrer"><SocialIcon label={s.label} />{s.label}</a>
            ))}
            {profile.resume && <a href={profile.resume} target="_blank" rel="noreferrer">Résumé</a>}
          </div>
        </div>

        {!draft ? (
          <form className="talk-form" onSubmit={submit} noValidate>
            <label>Your name<input value={form.name} onChange={set("name")} autoComplete="name" placeholder="What should I call you?" /></label>
            <label>Email address<input type="email" value={form.email} onChange={set("email")} autoComplete="email" placeholder="you@company.com" /></label>
            <label className="wide">What do you have in mind?<textarea value={form.message} onChange={set("message")} placeholder="A little about your opportunity or project..." /></label>
            <p className="form-error wide" role="alert">{error}</p>
            <button className="btn-box" type="submit">Create email draft<svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9" /></svg></button>
          </form>
        ) : (
          <div className="talk-draft">
            <p className="ia-label">Your email is ready · to {profile.email}</p>
            <pre>{draft.body}</pre>
            <div className="talk-draft-actions">
              <a className="btn-box" href={mailto}>Open in mail app<svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9" /></svg></a>
              <button className="btn-line-sm" onClick={() => copy("draft", `To: ${profile.email}\nSubject: ${draft.subject}\n\n${draft.body}`)}>{copied === "draft" ? "Copied" : "Copy message"}</button>
              <button className="btn-line-sm" onClick={() => setDraft(null)}>Edit</button>
            </div>
            <p className="form-error" role="alert">{error}</p>
          </div>
        )}
      </div>
    </section>
  );
}
