import { profile } from "../data/profile.js";
import { useInView } from "../hooks";
import SplitHeading from "./SplitHeading.jsx";

/** "Tech Stack": three staggered columns of chips, each column draws its rule as it arrives. */
export default function Skills() {
  const [ref, inView] = useInView({ rootMargin: "0px 0px -18% 0px" });
  return (
    <section className="section tech" id="skills">
      <div className="wrap">
        <div className="stack-head">
          <SplitHeading text="Tech Stack" />
          <p>The tools behind my work.</p>
        </div>
        <div ref={ref} className={`stack-cols ${inView ? "in" : ""}`}>
          {profile.skills.map((g, gi) => (
            <div className="stack-col" key={g.group} style={{ "--g": gi }}>
              <h3>{g.group}</h3>
              <p className="stack-sub">{g.sub}</p>
              <ul>
                {g.items.map((it, i) => (
                  <li key={it} className={g.strong?.includes(it) ? "strong" : ""} style={{ "--i": i }}>{it}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
