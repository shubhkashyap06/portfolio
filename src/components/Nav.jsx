import { useEffect, useRef, useState } from "react";
import { profile } from "../data/profile.js";
import { goSection, navigate } from "../lib/router.jsx";
import { WORLD_URL } from "../lib/world.js";
import { SocialIcon } from "./Contact.jsx";

const BIG = [
  ["/projects", "Projects"],
  ["about", "About"],
  ["contact", "Contact"],
];
const SMALL = [
  ["skills", "Skills"],
  ["experience", "Experience"],
  ["work", "Featured work"],
];

/** Text split into letters, so each one can fall on its own when the menu closes. */
const Letters = ({ text }) => [...text].map((c, i) => <span className="fx" key={i}>{c === " " ? "\u00a0" : c}</span>);

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Closing the menu: every letter and icon drops with gravity, tumbles, bounces off the
   bottom of the card and fades; then the empty card shrinks away and `then()` runs
   (the scroll to the section you picked). */
function collapse(card, setPhase, then) {
  const fx = [...card.querySelectorAll(".fx")];
  const box = card.getBoundingClientRect();
  const floor = box.height - 14;
  const bodies = fx.map((el) => {
    const r = el.getBoundingClientRect();
    return {
      el, x: 0, y: 0, r: 0,
      left: r.left - box.left, right: r.right - box.left, bottom: r.bottom - box.top,
      vx: (Math.random() - 0.5) * 340, vy: -60 - Math.random() * 260, vr: (Math.random() - 0.5) * 620,
    };
  });
  setPhase("falling");
  let last = performance.now(), raf;
  const g = 2600;
  const step = (now) => {
    const dt = Math.min(0.032, (now - last) / 1000);
    last = now;
    for (const b of bodies) {
      b.vy += g * dt;
      b.x += b.vx * dt; b.y += b.vy * dt; b.r += b.vr * dt;
      if (b.bottom + b.y > floor) { b.y = floor - b.bottom; b.vy *= -0.3; b.vx *= 0.75; b.vr *= 0.6; }
      if (b.left + b.x < 10) { b.x = 10 - b.left; b.vx = Math.abs(b.vx) * 0.5; }
      if (b.right + b.x > box.width - 10) { b.x = box.width - 10 - b.right; b.vx = -Math.abs(b.vx) * 0.5; }
      b.el.style.transform = `translate(${b.x.toFixed(1)}px, ${b.y.toFixed(1)}px) rotate(${b.r.toFixed(1)}deg)`;
    }
    raf = requestAnimationFrame(step);
  };
  raf = requestAnimationFrame(step);
  setTimeout(() => setPhase("falling fading"), 720);
  setTimeout(() => setPhase("falling fading vanish"), 980);
  setTimeout(() => {
    cancelAnimationFrame(raf);
    then();
  }, 1420);
}

export default function Nav({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false);
  const [phase, setPhase] = useState(""); // "" | falling… | reset
  const closing = phase !== "";
  const panel = useRef(null);

  const brand = useRef(null);

  // The name in the pill tips over while you scroll, then settles back
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let lastY = window.scrollY, settle;
    const onScroll = () => {
      const dy = window.scrollY - lastY;
      lastY = window.scrollY;
      const tilt = Math.max(-50, Math.min(50, -dy * 1.4));
      brand.current?.style.setProperty("--tilt", `${tilt.toFixed(1)}deg`);
      clearTimeout(settle);
      settle = setTimeout(() => brand.current?.style.setProperty("--tilt", "0deg"), 140);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); clearTimeout(settle); };
  }, []);

  // close with the falling-letters effect, then run `after` (a scroll or page change)
  const close = (after) => {
    if (closing) return;
    const card = panel.current;
    const finish = () => {
      // jump the (invisible) card back off-screen without animating, then tidy up
      setPhase("reset");
      setOpen(false);
      card?.querySelectorAll(".fx").forEach((el) => (el.style.transform = ""));
      requestAnimationFrame(() => requestAnimationFrame(() => setPhase("")));
      after?.();
    };
    if (!card || reduced()) return finish();
    collapse(card, setPhase, finish);
  };

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && open && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  useEffect(() => {
    if (open) setTimeout(() => panel.current?.querySelector("button, a")?.focus({ preventScroll: true }), 320);
  }, [open]);

  const go = (id) => close(() => (id.startsWith("/") ? navigate(id) : goSection(id)));
  const goWorld = (e) => {
    e.preventDefault();
    close(() => (window.location.href = WORLD_URL));
  };

  return (
    <>
      <header className="nav">
        <button ref={brand} className="nav-brand" onClick={() => goSection("top")} aria-label="Back to top">{profile.firstName}</button>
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

      <div className={`menu-scrim ${open && !phase.includes("vanish") && phase !== "reset" ? "on" : ""}`} onClick={() => close()} />
      <aside id="menu" ref={panel} className={`menu ${open ? "open" : ""} ${phase}`} inert={!open || closing} aria-label="Menu">
        <button className="menu-close" onClick={() => close()} aria-label="Close menu">
          <span className="menu-close-word"><Letters text="close" /></span><span className="menu-x fx" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18" /></svg></span>
        </button>
        <nav className="menu-big" aria-label="Main">
          {BIG.map(([id, label], i) => (
            <button key={id} onClick={() => go(id)} style={{ "--i": i }} aria-label={label}><Letters text={label} /></button>
          ))}
        </nav>
        <div className="menu-small" style={{ "--i": 3 }}>
          {SMALL.map(([id, label]) => <button key={id} onClick={() => go(id)} aria-label={label}><Letters text={label} /></button>)}
          <a href={WORLD_URL} onClick={goWorld} aria-label={`World of ${profile.firstName}`}><Letters text={`World of ${profile.firstName}`} /></a>
        </div>
        <div className="menu-foot" style={{ "--i": 4 }}>
          <a href={`mailto:${profile.email}`} aria-label={profile.email}><Letters text={profile.email} /></a>
          <div className="menu-icons">
            {profile.socials.map((s) => (
              <a key={s.label} className="fx" href={s.url} target="_blank" rel="noreferrer" aria-label={s.label}><SocialIcon label={s.label} /></a>
            ))}
          </div>
        </div>
      </aside>
    </>
  );
}
