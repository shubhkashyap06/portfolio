import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { profile } from "../data/profile.js";
import { prefersReducedMotion, scrollToId } from "../hooks";
import { WORLD_URL } from "../lib/world.js";

/* The first screen and the About block are one pinned scene on laptops:
   the big title scrolls away while the photo flips (rotateY) and glides into
   the About layout. Phones and reduced-motion get the same content, unpinned. */

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const range = (p, a, b) => clamp((p - a) / (b - a));

/** "**bold** words" → highlighted spans */
function Rich({ text }) {
  return text.split(/(\*\*[^*]+\*\*)/).map((part, i) =>
    part.startsWith("**") ? <b key={i}>{part.slice(2, -2)}</b> : <span key={i}>{part}</span>
  );
}

function Photo() {
  const [ok, setOk] = useState(Boolean(profile.photo));
  return ok ? (
    <picture>
      <source srcSet={profile.photo.replace(/\.jpe?g$/, ".webp")} type="image/webp" />
      <img src={profile.photo} alt={`Portrait of ${profile.name}`} width="720" height="720" onError={() => setOk(false)} />
    </picture>
  ) : (
    <div className="photo-fallback" role="img" aria-label={profile.name}><span>{profile.initials}</span></div>
  );
}

/** Faint code in the background, like an editor left open behind the title. */
function useSource() {
  return useMemo(() => {
    const { assistant, assistantFacts, journey, moreProjects, ...shown } = profile;
    return `// src/data/profile.js\nexport const profile = ${JSON.stringify(shown, null, 2).replace(/"([a-zA-Z]+)":/g, "$1:")};\n`;
  }, []);
}

/** "{{ /AI & FULL-STACK DEVELOPMENT }}" typed out once, then a blinking caret. */
function TypedTag({ text, on }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!on) return;
    if (prefersReducedMotion()) return setN(text.length);
    let i = 0;
    const id = setInterval(() => { i += 1; setN(i); if (i >= text.length) clearInterval(id); }, 55);
    return () => clearInterval(id);
  }, [on, text]);
  return (
    <span aria-hidden="true">{"{{ /"}{text.slice(0, n)}<span className="tag-caret" />{" }}"}</span>
  );
}

function usePinned() {
  const q = "(min-width: 900px) and (min-height: 560px)";
  const get = () => typeof window !== "undefined" && window.matchMedia(q).matches && !prefersReducedMotion();
  const [pinned, setPinned] = useState(get);
  useEffect(() => {
    const mq = window.matchMedia(q);
    const on = () => setPinned(get());
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return pinned;
}

export default function Hero({ ready }) {
  const pinned = usePinned();
  const source = useSource();
  const sec = useRef(null);
  const stage = useRef(null);
  const start = useRef(null);
  const slot = useRef(null);
  const photo = useRef(null);
  const a = profile.about;

  // Scroll-driven scene (laptops only)
  useLayoutEffect(() => {
    if (!pinned) return;
    const el = sec.current, st = stage.current, ph = photo.current;
    let rects = null, raf = 0, last = -1;

    const measure = () => {
      const base = st.getBoundingClientRect();
      const r = (n) => {
        const b = n.getBoundingClientRect();
        return { x: b.left - base.left, y: b.top - base.top, w: b.width, h: b.height };
      };
      // measure the landing spot without the About block's slide-in offset
      const about = slot.current.parentElement;
      about.style.transform = "none";
      rects = { a: r(start.current), b: r(slot.current) };
      about.style.transform = "";
      ph.style.width = `${rects.b.w}px`;
      ph.style.height = `${rects.b.h}px`;
      last = -1;
      tick();
    };

    const tick = () => {
      raf = 0;
      if (!rects) return;
      const top = el.getBoundingClientRect().top;
      const total = el.offsetHeight - window.innerHeight;
      const p = clamp(-top / total);
      if (Math.abs(p - last) < 0.0005) return;
      last = p;
      el.style.setProperty("--p", p.toFixed(4));
      el.style.setProperty("--t1", range(p, 0, 0.42).toFixed(4)); // title leaves
      el.style.setProperty("--t2", range(p, 0.12, 0.5).toFixed(4)); // corner tags leave
      el.style.setProperty("--t3", range(p, 0.55, 0.9).toFixed(4)); // about arrives

      const m = ease(range(p, 0.08, 0.78)); // photo travel
      const { a: A, b: B } = rects;
      const s = (A.w + (B.w - A.w) * m) / B.w;
      // scale is around the centre (so the flip pivots on the middle), so offset the corner
      const x = A.x + (B.x - A.x) * m - (B.w * (1 - s)) / 2;
      const y = A.y + (B.y - A.y) * m - (B.h * (1 - s)) / 2;
      const spin = Math.sin(Math.PI * range(p, 0.18, 0.78)); // 0 → edge-on → 0
      ph.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${s}) perspective(1200px) rotateY(${(-82 * spin).toFixed(2)}deg) rotateZ(${(3 * spin).toFixed(2)}deg)`;
    };

    const onScroll = () => { if (!raf) raf = requestAnimationFrame(tick); };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(st);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.fonts?.ready.then(measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [pinned]);

  return (
    <section ref={sec} className={`intro ${pinned ? "pinned" : "flat"} ${ready ? "ready" : ""}`} id="top">
      <div className="intro-stage" ref={stage}>
        <pre className="intro-code" aria-hidden="true">{source}</pre>

        {/* ---- first screen ---- */}
        <div className="intro-hero">
          <h1 className="intro-title" aria-label={`${profile.heroTitle.join(" ")}, ${profile.name}`}>
            <span className="it-line l1" aria-hidden="true"><span className="it-br">&lt;</span>{profile.heroTitle[0]}</span>
            <span className="it-line l2" aria-hidden="true">{profile.heroTitle[1]}<span className="it-br">/&gt;</span></span>
          </h1>
          <div className="intro-start" ref={start}>{!pinned && <div className="intro-photo"><Photo /></div>}</div>
          <p className="intro-tag" aria-label={`{{ /${profile.heroTag} }}`}><TypedTag text={profile.heroTag} on={ready} /></p>
        </div>

        {/* ---- about (the photo lands in .intro-slot) ---- */}
        <div className="intro-about" id={pinned ? undefined : "about"}>
          <div className="ia-left">
            <h2 className="ia-hi">{a.greeting.replace(/\.$/, "")}<span>.</span></h2>
            <p className="ia-sub">{a.sub}</p>
            <div className="ia-now">
              <p className="ia-label">{a.currently.label}</p>
              {a.currently.lines.map((l, i) => <p key={l} className={i === 0 ? "strong" : ""}>{l}</p>)}
            </div>
          </div>
          <div className="intro-slot" ref={slot} aria-hidden="true" />
          <div className="ia-right">
            <p className="ia-bio"><Rich text={a.bio} /></p>
            <p className="ia-status"><span className="dot-live" />{profile.status}</p>
            <div className="ia-actions">
              <button className="btn-box" onClick={() => scrollToId("work")}>
                Explore projects
                <svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9" /></svg>
              </button>
              <a className="ia-world" href={WORLD_URL}>Ride through my world →</a>
            </div>
          </div>
        </div>

        {pinned && <div className="intro-photo float" ref={photo}><Photo /></div>}
      </div>
      {/* where "About" links land: the end of the pinned scene, when the photo has arrived */}
      {pinned && <span id="about" className="intro-anchor" aria-hidden="true" />}
    </section>
  );
}
