import { useEffect, useRef } from "react";
import { profile } from "../data/profile.js";
import { prefersReducedMotion } from "../hooks";
import SplitHeading from "./SplitHeading.jsx";

export default function Skills() {
  const all = profile.skills.flatMap((g) => g.items.map((s) => s.name));
  const rowA = [...all, ...all];
  const rowB = [...all].reverse();
  const rowB2 = [...rowB, ...rowB];
  const marqueeRef = useRef(null);

  // The marquee leans with your scroll speed, then settles
  useEffect(() => {
    const el = marqueeRef.current;
    if (!el || prefersReducedMotion()) return;
    let last = window.scrollY, skew = 0, id, visible = false;
    const loop = () => {
      const y = window.scrollY;
      const v = Math.max(-40, Math.min(40, y - last));
      last = y;
      skew += (v * -0.18 - skew) * 0.12;
      el.style.setProperty("--skew", `${skew.toFixed(2)}deg`);
      if (visible) id = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(id);
      if (visible) { last = window.scrollY; id = requestAnimationFrame(loop); }
    });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(id); };
  }, []);

  return (
    <section className="section" id="skills">
      <div className="marquee" ref={marqueeRef} aria-hidden="true">
        <div className="marquee-row">{rowA.map((s, i) => <span key={i}>{s}<i>✳</i></span>)}</div>
        <div className="marquee-row reverse">{rowB2.map((s, i) => <span key={i}>{s}<i>✳</i></span>)}</div>
      </div>

      <div className="wrap">
        <div className="sec-head">
          <SplitHeading text="Toolbox." />
          <p>What I reach for, and where I've actually used it.</p>
        </div>
        <div className="skill-groups">
          {profile.skills.map((g) => (
            <div key={g.group} className="skill-group">
              <h3>{g.group}</h3>
              <ul>
                {g.items.map((s) => (
                  <li key={s.name}>
                    <span className="skill-name">{s.name}</span>
                    <span className="skill-note">{s.note}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
