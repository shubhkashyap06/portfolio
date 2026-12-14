import { useEffect, useMemo, useRef, useState } from "react";
import { profile } from "../data/profile.js";
import { prefersReducedMotion, scrollToId, useTypewriter } from "../hooks";
import Magnetic from "./Magnetic.jsx";

/** Your own profile.js rendered as code, used as the hero backdrop. */
function useSource() {
  return useMemo(() => {
    const { assistant, assistantFacts, ...shown } = profile;
    return `// src/data/profile.js\nexport const profile = ${JSON.stringify(shown, null, 2)
      .replace(/"([a-zA-Z]+)":/g, "$1:")};\n\nexport default function Portfolio() {\n  return <Changelog entries={profile.journey} />;\n}\n`;
  }, []);
}

/** Portrait card that tilts toward the pointer. Falls back to a monogram until /public/me.jpg exists. */
function PhotoCard() {
  const ref = useRef(null);
  const [photoOk, setPhotoOk] = useState(Boolean(profile.photo));

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || !window.matchMedia("(pointer: fine)").matches) return;
    const move = (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      el.style.setProperty("--rx", `${(-py * 14).toFixed(2)}deg`);
      el.style.setProperty("--ry", `${(px * 16).toFixed(2)}deg`);
      el.style.setProperty("--gx", `${((px + 0.5) * 100).toFixed(1)}%`);
      el.style.setProperty("--gy", `${((py + 0.5) * 100).toFixed(1)}%`);
    };
    const leave = () => {
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <figure className="hero-photo">
      <div className="photo-tilt" ref={ref}>
        {photoOk ? (
          <img src={profile.photo} alt={`Portrait of ${profile.name}`} onError={() => setPhotoOk(false)} />
        ) : (
          <div className="photo-fallback" role="img" aria-label={profile.name}>
            <span>{profile.initials}</span>
          </div>
        )}
        <span className="photo-sheen" aria-hidden="true" />
        <span className="badge-ver">{profile.journey.at(-1).version}</span>
      </div>
      <figcaption>{profile.role}, {profile.location}</figcaption>
    </figure>
  );
}

export default function Hero({ ready, onAsk }) {
  const heroRef = useRef(null);
  const source = useSource();
  const typed = useTypewriter(profile.rotating);

  // Spotlight + glow follow the pointer (drift on their own when idle / on touch)
  // and the layers separate as you scroll away.
  useEffect(() => {
    const el = heroRef.current;
    // Touch screens skip the spotlight loop: it repaints a large masked layer every frame.
    if (!el || prefersReducedMotion() || !window.matchMedia("(pointer: fine)").matches) return;
    let tx = 0.5, ty = 0.4, x = 0.5, y = 0.4, lastMove = 0, id, visible = true;
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width;
      ty = (e.clientY - r.top) / r.height;
      lastMove = performance.now();
    };
    const loop = (t) => {
      if (t - lastMove > 2500) {
        tx = 0.5 + Math.sin(t / 2600) * 0.32;
        ty = 0.45 + Math.cos(t / 3400) * 0.28;
      }
      x += (tx - x) * 0.07;
      y += (ty - y) * 0.07;
      const s = Math.min(window.scrollY, window.innerHeight);
      el.style.setProperty("--mx", `${(x * 100).toFixed(2)}%`);
      el.style.setProperty("--my", `${(y * 100).toFixed(2)}%`);
      el.style.setProperty("--s", s.toFixed(1));
      if (visible) id = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(id);
      if (visible) id = requestAnimationFrame(loop);
    });
    io.observe(el);
    el.addEventListener("pointermove", onMove);
    return () => {
      io.disconnect();
      el.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(id);
    };
  }, []);

  let i = 0;
  return (
    <section className={`hero ${ready ? "ready" : ""}`} id="top" ref={heroRef}>
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-code" aria-hidden="true">
        <pre className="code-dim">{source}</pre>
        <pre className="code-lit">{source}</pre>
      </div>

      <div className="hero-inner">
        <p className="hero-status"><span className="dot-live" />{profile.status}</p>

        <h1 className="hero-title" aria-label={profile.headline.join(" ")}
          style={{ "--len": Math.max(...profile.headline.map((l) => l.length)) }}>
          {profile.headline.map((line, li) => (
            <span className={`hero-line hero-line-${li}`} key={li} aria-hidden="true">
              {[...line].map((ch) => (
                <span className="ch" style={{ "--i": i++ }} key={i}>{ch === " " ? " " : ch}</span>
              ))}
            </span>
          ))}
        </h1>

        <div className="hero-bottom">
          <div className="hero-copy">
            <p className="hero-typed" aria-live="off">
              <span className="brace">{"{ "}</span>
              <span>{typed}</span>
              <span className="caret" />
              <span className="brace">{" }"}</span>
            </p>
            <p className="hero-intro">{profile.intro}</p>
            <div className="hero-actions">
              <Magnetic>
                <button className="btn btn-solid" onClick={onAsk}>
                  <svg viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4z" /></svg>Ask my AI
                </button>
              </Magnetic>
              <Magnetic>
                <button className="btn btn-line" onClick={() => scrollToId("journey")}>See the journey</button>
              </Magnetic>
            </div>
          </div>
          <PhotoCard />
        </div>
      </div>

      <button className="scroll-cue" onClick={() => scrollToId("journey")} aria-label="Scroll to journey">
        <span />
      </button>
    </section>
  );
}
