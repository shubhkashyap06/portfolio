import { profile } from "../data/profile.js";
import { useInView } from "../hooks";
import SplitHeading from "./SplitHeading.jsx";

/* "Experience.": a wavy line that draws itself across the page, one dot per role,
   alternating high and low. Phones get a straight vertical line instead. */
const HI = 0.16, LO = 0.84;

function wave(n) {
  const pts = Array.from({ length: n }, (_, i) => [((i + 0.12) / n) * 1000, (i % 2 ? LO : HI) * 100]);
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 1; i < n; i++) {
    const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], mx = (x0 + x1) / 2;
    d += ` C${mx},${y0} ${mx},${y1} ${x1},${y1}`;
  }
  return { d, pts };
}

export default function Experience() {
  const list = profile.experience;
  const [ref, inView] = useInView({ rootMargin: "0px 0px -20% 0px" });
  const { d } = wave(list.length);

  return (
    <section className="section exp" id="experience">
      <div className="wrap">
        <div className="exp-head">
          <SplitHeading text="Experience." />
          <p>What I'm doing now.<br />And how I got here.</p>
        </div>

        <div ref={ref} className={`exp-track ${inView ? "in" : ""}`} style={{ "--n": list.length }}>
          <svg className="exp-wave" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true">
            <path d={d} pathLength="1" vectorEffect="non-scaling-stroke" />
          </svg>
          {list.map((e, i) => (
            <span key={e.title} aria-hidden="true" className={`exp-dot ${i === 0 ? "first" : ""}`}
              style={{ "--i": i, "--x": `${((i + 0.12) / list.length) * 100}%`, "--y": i % 2 ? LO : HI }} />
          ))}
          <ol>
            {list.map((e, i) => (
              <li key={e.title} style={{ "--i": i, "--y": i % 2 ? LO : HI }}>
                <span className="exp-tag">{e.tag}</span>
                <p className="exp-when">{e.when}</p>
                <h3>{e.title}</h3>
                <p className="exp-org">{e.org}</p>
                <p className="exp-note">{e.note.split("**").map((t, k) => (k % 2 ? <strong key={k}>{t}</strong> : t))}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="exp-hacks">
          <p>Hackathons</p>
          <ul>
            {profile.hackathons.map((h) => (
              <li key={h.name} className={h.kind}><b>{h.result}</b>{h.name}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
