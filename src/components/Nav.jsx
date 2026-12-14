import { useEffect, useState } from "react";
import { profile } from "../data/profile.js";
import { useClock } from "../hooks";
import { goSection, navigate } from "../lib/router.jsx";

const LINKS = [
  ["journey", "Journey"],
  ["ride", "3D ride"],
  ["hackathons", "Hackathons"],
  ["work", "Work"],
  ["skills", "Toolbox"],
  ["contact", "Contact"],
  ["/projects", "All projects"],
];

export default function Nav({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const time = useClock(profile.timezone);

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 120);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const go = (id) => {
    setOpen(false);
    setTimeout(() => (id.startsWith("/") ? navigate(id) : id === "top" ? goSection("top") : goSection(id)), 120);
  };

  return (
    <>
      <div className={`nav-scrim ${open ? "on" : ""}`} onClick={() => setOpen(false)} />
      <header className={`nav ${open ? "open" : ""} ${compact ? "compact" : ""}`}>
        <div className="nav-bar">
          <button className="nav-brand" onClick={() => go("top")} aria-label="Back to top">
            <span className="nav-mono">{profile.initials}</span>
            <span className="nav-name">{profile.name}</span>
          </button>
          <div className="nav-actions">
            <button className="icon-btn" onClick={onToggleTheme} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}>
              {theme === "dark" ? (
                <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.5" /><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" /></svg>
              ) : (
                <svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z" /></svg>
              )}
            </button>
            <button className={`menu-btn ${open ? "x" : ""}`} onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="nav-panel" aria-label={open ? "Close menu" : "Open menu"}>
              <span /><span /><span />
            </button>
          </div>
        </div>

        <div className="nav-panel" id="nav-panel" inert={!open}>
          <div className="nav-panel-inner">
            <nav aria-label="Main">
              <ul>
                {LINKS.map(([id, label], i) => (
                  <li key={id} style={{ "--i": i }}>
                    <button onClick={() => go(id)}>{label}<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg></button>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="nav-meta">
              <p><span className="dot-live" />{profile.status}</p>
              <p>{time} in {profile.location}</p>
              <div className="nav-socials">
                {profile.socials.map((s) => <a key={s.label} href={s.url} target="_blank" rel="noreferrer">{s.label}</a>)}
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
