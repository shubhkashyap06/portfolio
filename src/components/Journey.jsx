import { useEffect, useMemo, useRef, useState } from "react";
import { profile } from "../data/profile.js";
import { useScrollProgress } from "../hooks";
import SplitHeading from "./SplitHeading.jsx";

const H = 200; // wave height in px (desktop)
const HIGH = 46, LOW = 154;

const STATUS = { shipped: "Shipped", deprecated: "Deprecated", current: "Current" };

export default function Journey() {
  const items = profile.journey;
  const n = items.length;
  const [ref, progress] = useScrollProgress({ start: 0.85, end: 0.55 });
  const pathRef = useRef(null);
  const [tip, setTip] = useState({ x: 0, y: HIGH });

  // Points spread evenly across 0..1000, alternating high/low
  const pts = useMemo(
    () => items.map((_, i) => ({ x: (1000 / n) * (i + 0.15), y: i % 2 ? LOW : HIGH })),
    [items, n]
  );
  const d = useMemo(() => {
    let s = `M 0 ${pts[0].y} L ${pts[0].x} ${pts[0].y}`;
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1], b = pts[i], dx = (b.x - a.x) / 2;
      s += ` C ${a.x + dx} ${a.y}, ${b.x - dx} ${b.y}, ${b.x} ${b.y}`;
    }
    return s + ` L 1000 ${pts.at(-1).y}`;
  }, [pts]);

  // The glowing comet rides the tip of the drawn line
  useEffect(() => {
    const p = pathRef.current;
    if (!p || !p.getTotalLength) return;
    const len = p.getTotalLength();
    const pt = p.getPointAtLength(len * progress);
    setTip({ x: pt.x, y: pt.y });
  }, [progress, d]);

  // An entry lights up once the comet has passed its node
  const reached = (i) => progress >= 0.995 || (progress > 0 && tip.x >= pts[i].x - 6);

  return (
    <section className="section journey" id="journey">
      <div className="wrap">
        <div className="sec-head">
          <SplitHeading text="Changelog." />
          <p>Every engineer ships versions. These are mine, from the first line of code in {profile.startedCoding.when} to now, including the one I had to deprecate.</p>
        </div>
      </div>

      <div className="wrap journey-track" ref={ref} style={{ "--p": progress }}>
        {/* Desktop wave */}
        <div className="wave-box" aria-hidden="true">
          <svg className="wave" viewBox={`0 0 1000 ${H}`} preserveAspectRatio="none">
            <defs>
              <linearGradient id="waveGrad" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1000" y2="0">
                <stop offset="0" style={{ stopColor: "var(--ink)" }} />
                <stop offset="0.7" style={{ stopColor: "var(--ink)" }} />
                <stop offset="1" style={{ stopColor: "var(--accent)" }} />
              </linearGradient>
            </defs>
            <path d={d} className="wave-ghost" vectorEffect="non-scaling-stroke" />
            <path d={d} ref={pathRef} className="wave-line" pathLength="1" vectorEffect="non-scaling-stroke"
              style={{ strokeDasharray: 1, strokeDashoffset: 1 - progress }} />
          </svg>
          <span className={`comet ${progress > 0.01 && progress < 0.995 ? "on" : ""}`}
            style={{ left: `${tip.x / 10}%`, top: `${tip.y}px` }} />
        </div>
        {/* Mobile rail */}
        <div className="rail" aria-hidden="true"><span style={{ transform: `scaleY(${progress})` }} /></div>

        <ol className="entries" style={{ "--n": n }}>
          {items.map((e, i) => (
            <li key={e.version} className={`entry ${e.status} ${reached(i) ? "lit" : ""}`}
              style={{ "--y": `${pts[i].y}px` }}>
              <span className="node" aria-hidden="true" />
              <div className="entry-body">
                <p className="entry-meta">
                  <span className="ver">{e.version}</span>
                  <span className="when">{e.when}</span>
                </p>
                <h3>{e.title}</h3>
                <p className="org">{e.org}</p>
                <span className={`tag tag-${e.status}`}>{STATUS[e.status]}</span>
                <p className="summary">{e.summary}</p>
                {e.lesson && (
                  <p className="lesson"><strong>What I merged into main</strong>{e.lesson}</p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
