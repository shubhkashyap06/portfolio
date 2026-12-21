import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { profile } from "../data/profile.js";
import { prefersReducedMotion } from "../hooks";
import { WORLD_URL } from "../lib/world.js";
import { navigate } from "../lib/router.jsx";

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

/** Code behind the title, like an editor left open: profile data plus the page itself. */
function useSource() {
  return useMemo(() => {
    const { assistant, assistantFacts, journey, about, projects, ...shown } = profile;
    const data = JSON.stringify(shown, null, 2).replace(/"([a-zA-Z]+)":/g, "$1:");
    const work = profile.projects.map((x) => `  { slug: "${x.slug}", title: "${x.title}", stack: [${x.stack.slice(0, 4).map((t) => `"${t}"`).join(", ")}], status: "${x.status}" },`).join("\n");
    const jsx = `export default function Portfolio() {
  return (
    <main>
      <Intro title="SOFTWARE ENGINEER" photo="/me.jpg" />
      <About name="${profile.name}" role="${profile.about.sub}" />
      <section id="skills">
        {profile.skills.map(({ group, items }) => (
          <Column key={group} title={group} chips={items} />
        ))}
      </section>
      <MacScreen projects={projects} />
      <Experience items={profile.experience} />
      <Contact email="${profile.email}" />
    </main>
  );
}`;
    return `// src/data/profile.js\nexport const profile = ${data};\n\nexport const projects = [\n${work}\n];\n\n${jsx}\n`;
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

function useMotion() {
  const q = "(min-height: 480px)";
  const get = () => typeof window !== "undefined" && window.matchMedia(q).matches && !prefersReducedMotion();
  const [on, setOn] = useState(get);
  useEffect(() => {
    const mq = window.matchMedia(q);
    const f = () => setOn(get());
    mq.addEventListener("change", f);
    return () => mq.removeEventListener("change", f);
  }, []);
  return on;
}

/* The page scrolls normally (the title scrolls away) while the photo holds its place on
   screen, flips over once, and lands in the About block as it arrives. Laptops and phones
   both get it (phones with a stacked About). Reduced motion: the photo just sits still. */
export default function Hero({ ready }) {
  const motion = useMotion();
  const source = useSource();
  const sec = useRef(null);
  const start = useRef(null);
  const slot = useRef(null);
  const about = useRef(null);
  const photo = useRef(null);
  const a = profile.about;

  // Flashlight: the faint code behind the title lights up around the cursor (mouse only)
  const hero = useRef(null);
  useEffect(() => {
    const el = hero.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let tx = -999, ty = -999, x = -999, y = -999, raf = 0, on = false;
    const loop = () => {
      x += (tx - x) * 0.18;
      y += (ty - y) * 0.18;
      el.style.setProperty("--mx", `${x.toFixed(1)}px`);
      el.style.setProperty("--my", `${y.toFixed(1)}px`);
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.4 ? requestAnimationFrame(loop) : 0;
    };
    const move = (e) => {
      const r = el.getBoundingClientRect();
      tx = e.clientX - r.left;
      ty = e.clientY - r.top;
      if (!on) { x = tx; y = ty; on = true; el.classList.add("lit"); }
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const leave = () => { on = false; el.classList.remove("lit"); };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(raf);
    };
  }, []);

  useLayoutEffect(() => {
    if (!motion) return;
    const el = sec.current, ph = photo.current;
    let geo = null, raf = 0;

    const measure = () => {
      const base = el.getBoundingClientRect();
      const r = (n) => {
        const b = n.getBoundingClientRect();
        return { x: b.left - base.left, y: b.top - base.top, w: b.width, h: b.height };
      };
      const ab = about.current;
      ab.classList.add("measuring");
      geo = { A: r(start.current), B: r(slot.current), end: Math.max(1, ab.offsetTop) };
      ab.classList.remove("measuring");
      ph.style.width = `${geo.B.w}px`;
      ph.style.height = `${geo.B.h}px`;
      tick();
    };

    const tick = () => {
      raf = 0;
      if (!geo) return;
      const { A, B, end } = geo;
      const sc = clamp(-el.getBoundingClientRect().top, 0, 1e6); // how far into the section we've scrolled
      const p = clamp(sc / end);
      el.style.setProperty("--p", p.toFixed(4));
      el.style.setProperty("--sc", sc.toFixed(1));

      const m = ease(p);
      // on-screen position goes from the hero spot to where the About slot sits once About is in view
      const vx = A.x + (B.x - A.x) * m;
      const vy = A.y + (B.y - end - A.y) * m;
      const w = A.w + (B.w - A.w) * m;
      const s = w / B.w;
      const x = vx - (B.w * (1 - s)) / 2;
      const y = sc + vy - (B.h * (1 - s)) / 2;
      const spin = 180 * ease(range(p, 0.06, 0.94)); // one flip; the back face shows the photo too
      const tilt = Math.sin((Math.PI * spin) / 180) * 3;
      ph.style.transform = `translate3d(${x.toFixed(1)}px, ${(p >= 1 ? B.y - (B.h * (1 - s)) / 2 : y).toFixed(1)}px, 0) scale(${s.toFixed(4)}) perspective(1400px) rotateY(${spin.toFixed(2)}deg) rotateZ(${tilt.toFixed(2)}deg)`;
    };

    const onScroll = () => { if (!raf) raf = requestAnimationFrame(tick); };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.fonts?.ready.then(measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [motion]);

  return (
    <section ref={sec} className={`intro ${motion ? "motion" : "flat"} ${ready ? "ready" : ""}`} id="top">
      {/* ---- first screen ---- */}
      <div className="intro-hero" ref={hero}>
        <div className="intro-code" aria-hidden="true">
          <pre className="code-dim">{source}</pre>
          <pre className="code-lit">{source}</pre>
        </div>
        <h1 className="intro-title" aria-label={`${profile.heroTitle.join(" ")}, ${profile.name}`}>
          <span className="it-line l1" aria-hidden="true"><span className="it-br">&lt;</span>{profile.heroTitle[0]}</span>
          <span className="it-line l2" aria-hidden="true">{profile.heroTitle[1]}<span className="it-br">/&gt;</span></span>
        </h1>
        <div className="intro-start" ref={start}>{!motion && <div className="intro-photo"><Photo /></div>}</div>
        <p className="intro-tag" aria-label={`{{ /${profile.heroTag} }}`}><TypedTag text={profile.heroTag} on={ready} /></p>
      </div>

      {/* ---- about: the photo lands in .intro-slot ---- */}
      <div className="intro-about" id="about" ref={about}>
        <div className="ia-left">
          <h2 className="ia-hi">{a.greeting.replace(/\.$/, "")}<span>.</span></h2>
          <p className="ia-sub">{a.sub.replace(" & ", "\n& ")}</p>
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
            <button className="btn-box" onClick={() => navigate("/projects")}>
              Explore projects
              <svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9" /></svg>
            </button>
            <a className="ia-world" href={WORLD_URL}>
              <svg className="flag" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 15V1.5" /><rect x="3.5" y="2" width="3" height="3" /><rect x="9.5" y="2" width="3" height="3" /><rect x="6.5" y="5" width="3" height="3" /><path d="M3.5 2h9v6h-9" className="edge" /></svg>
              Race me through my story <span className="new">new</span>
            </a>
          </div>
        </div>
      </div>

      {motion && (
        <div className="intro-photo float" ref={photo}>
          <div className="face front"><Photo /></div>
          <div className="face back" aria-hidden="true"><Photo /></div>
        </div>
      )}
    </section>
  );
}
