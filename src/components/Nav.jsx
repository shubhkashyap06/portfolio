import { useEffect, useRef, useState } from "react";
import { profile } from "../data/profile.js";
import { goSection, navigate } from "../lib/router.jsx";
import { WORLD_URL } from "../lib/world.js";
import { SocialIcon } from "./Contact.jsx";

const BIG = [
  ["work", "Projects"],
  ["about", "About"],
  ["contact", "Contact"],
];
const SMALL = [
  ["skills", "Skills"],
  ["experience", "Experience"],
  ["/projects", "All projects"],
];

export default function Nav({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false);
  const panel = useRef(null);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (open) setTimeout(() => panel.current?.querySelector("button, a")?.focus({ preventScroll: true }), 320);
  }, [open]);

  const go = (id) => {
    setOpen(false);
    setTimeout(() => (id.startsWith("/") ? navigate(id) : goSection(id)), 260);
  };

  return (
    <>
      <header className="nav">
        <button className="nav-brand" onClick={() => goSection("top")} aria-label="Back to top">{profile.firstName}</button>
        <div className="nav-actions">
          <button className="icon-btn" onClick={onToggleTheme} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}>
            {theme === "dark" ? (
              <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.5" /><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" /></svg>
            ) : (
              <svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z" /></svg>
            )}
          </button>
          <button className="menu-btn" onClick={() => setOpen(true)} aria-expanded={open} aria-controls="menu" aria-label="Open menu">
            <span /><span /><span />
          </button>
        </div>
      </header>

      <div className={`menu-scrim ${open ? "on" : ""}`} onClick={() => setOpen(false)} />
      <aside id="menu" ref={panel} className={`menu ${open ? "open" : ""}`} inert={!open} aria-label="Menu">
        <button className="menu-close" onClick={() => setOpen(false)}>
          close<span aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18" /></svg></span>
        </button>
        <nav className="menu-big" aria-label="Main">
          {BIG.map(([id, label], i) => (
            <button key={id} onClick={() => go(id)} style={{ "--i": i }}>{label}</button>
          ))}
        </nav>
        <div className="menu-small" style={{ "--i": 3 }}>
          {SMALL.map(([id, label]) => <button key={id} onClick={() => go(id)}>{label}</button>)}
          <a href={WORLD_URL}>World of {profile.firstName}</a>
        </div>
        <div className="menu-foot" style={{ "--i": 4 }}>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <div className="menu-icons">
            {profile.socials.map((s) => (
              <a key={s.label} href={s.url} target="_blank" rel="noreferrer" aria-label={s.label}><SocialIcon label={s.label} /></a>
            ))}
          </div>
        </div>
      </aside>
    </>
  );
}
