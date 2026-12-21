import { useEffect, useRef, useState } from "react";
import { profile } from "../data/profile.js";

// While the counter runs, a dev joke ticks along the bottom. At 100 the surname
// falls away and the first name flies into the nav pill, where it lands as the logo.
const LINES = [
  "booting shubh.exe",
  "npm install confidence",
  "centering a div…",
  "fixing one last bug…",
  "one more bug, then sleep. promise.",
];
const NAV_TOP = 14; // where the nav pill rests once loading ends (see .nav in global.css)
const ease = (t) => 1 - Math.pow(1 - t, 3);
const lineAt = (n) => (n >= 100 ? "ready." : LINES[Math.min(LINES.length - 1, Math.floor(n / 21))]);

export default function Preloader({ onDone, skip }) {
  const [n, setN] = useState(skip ? 100 : 0);
  const [phase, setPhase] = useState(skip ? "gone" : "count"); // count → fall → fly → gone
  const first = useRef(null);

  useEffect(() => {
    if (skip) { onDone(); return; }
    const root = document.documentElement;
    root.classList.add("brand-hidden");
    const duration = matchMedia("(max-width: 640px)").matches ? 1250 : 1450;
    const timers = [];
    let id, t0;
    const later = (fn, ms) => timers.push(setTimeout(fn, ms));
    const fly = () => {
      const el = first.current, brand = document.querySelector(".nav-brand"), nav = brand?.closest(".nav");
      if (el && brand && nav) {
        const r0 = el.getBoundingClientRect();
        const range = document.createRange(); range.selectNodeContents(brand);
        const rb = range.getBoundingClientRect();
        const dy = NAV_TOP - nav.getBoundingClientRect().top; // the nav slides down while we fly
        const s = rb.height / r0.height;
        el.style.transform = `translate(${rb.left - r0.left}px, ${rb.top + dy - r0.top}px) scale(${s})`;
        el.style.color = getComputedStyle(brand).color;
      }
      setPhase("fly");
      onDone(); // page and nav start moving in underneath
      later(() => root.classList.remove("brand-hidden"), 760);
      later(() => setPhase("gone"), 900);
    };
    const tick = (t) => {
      t0 ??= t;
      const k = Math.min(1, (t - t0) / duration);
      setN(Math.round(ease(k) * 100));
      if (k < 1) id = requestAnimationFrame(tick);
      else { later(() => setPhase("fall"), 220); later(fly, 520); }
    };
    id = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(id); timers.forEach(clearTimeout); root.classList.remove("brand-hidden"); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  if (phase === "gone") return null;
  const [firstName, ...rest] = profile.name.split(" ");
  const last = rest.join(" ") + ".";
  const line = lineAt(n);
  return (
    <div className={`preloader ${phase}`} aria-hidden="true">
      <div className="pl-bg" />
      <div className="pl-word">
        <span className="pl-first" ref={first}>
          {[...firstName].map((c, i) => <span key={i} className="pl-ch" style={{ "--i": i }}>{c}</span>)}
        </span>
        <span className="pl-last">
          {[...last].map((c, i) => (
            <span key={i} className="pl-ch" style={{ "--i": i + firstName.length, "--dx": `${(((i * 37) % 11) - 5) * 9}px`, "--r": `${(((i * 53) % 13) - 6) * 9}deg`, "--d": `${i * 45}ms` }}>{c}</span>
          ))}
        </span>
      </div>
      <div className="pl-ui">
        <div className="pl-row pl-top"><span>{profile.name}</span><span>Portfolio</span></div>
        <div className="pl-row">
          <span className="pl-line" key={line}><b>&gt;</b> {line}<i /></span>
          <span className="pl-count">{String(n).padStart(2, "0")}</span>
        </div>
        <div className="pl-bar"><span style={{ transform: `scaleX(${n / 100})` }} /></div>
      </div>
    </div>
  );
}
