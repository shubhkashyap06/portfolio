import { useState } from "react";
import { profile } from "../data/profile.js";
import SplitHeading from "./SplitHeading.jsx";
import Magnetic from "./Magnetic.jsx";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [error, setError] = useState("");
  const [draft, setDraft] = useState(null);
  const [copied, setCopied] = useState(false);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const { name, email, message } = form;
    if (!name.trim() || !message.trim() || !/^\S+@\S+\.\S+$/.test(email)) {
      setError("Add your name, a valid email and a message, then try again.");
      return;
    }
    setError("");
    const subject = `Hello from ${name.trim()}`;
    const body = `${message.trim()}\n\n— ${name.trim()} (${email.trim()})`;
    setDraft({ subject, body });
    setCopied(false);
  };

  const mailto = draft &&
    `mailto:${profile.email}?subject=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(draft.body)}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`To: ${profile.email}\nSubject: ${draft.subject}\n\n${draft.body}`);
      setCopied(true);
    } catch {
      setCopied(false);
      setError("Copy was blocked. Select the text above and copy it yourself.");
    }
  };

  return (
    <section className="section" id="contact">
      <div className="wrap">
        <div className="contact">
          <span className="contact-glow a" aria-hidden="true" />
          <span className="contact-glow b" aria-hidden="true" />
          <div className="contact-left">
            <SplitHeading text="Let's build something." />
            <p className="contact-sub">Hiring an intern, building a hackathon team, or starting something? Write to me.</p>
            <a className="contact-mail" href={`mailto:${profile.email}`}>{profile.email}</a>
            <div className="contact-socials">
              {profile.socials.map((s) => <a key={s.label} href={s.url} target="_blank" rel="noreferrer">{s.label}</a>)}
              {profile.resume && <a href={profile.resume} target="_blank" rel="noreferrer">Résumé</a>}
            </div>
          </div>

          {!draft ? (
            <form className="contact-form" onSubmit={submit} noValidate>
              <label>Your name<input value={form.name} onChange={set("name")} autoComplete="name" /></label>
              <label>Your email<input type="email" value={form.email} onChange={set("email")} autoComplete="email" /></label>
              <label>Message<textarea value={form.message} onChange={set("message")} placeholder="Tell me about the role or project" /></label>
              <p className="form-error" role="alert">{error}</p>
              <Magnetic><button className="btn btn-invert" type="submit">Prepare email</button></Magnetic>
            </form>
          ) : (
            <div className="draft">
              <p className="draft-title">Your email is ready</p>
              <p className="draft-to">To {profile.email}</p>
              <pre>{draft.body}</pre>
              <div className="draft-actions">
                <a className="btn btn-invert" href={mailto}>Open in mail app</a>
                <button className="btn btn-ghost-invert" onClick={copy}>{copied ? "Copied" : "Copy message"}</button>
                <button className="link-btn" onClick={() => setDraft(null)}>Edit</button>
              </div>
              <p className="form-error" role="alert">{error}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
