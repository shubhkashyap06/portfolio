import { profile } from "../data/profile.js";
import { useInView } from "../hooks";
import SplitHeading from "./SplitHeading.jsx";

const LABEL = { win: "Podium", host: "Organised", event: "Competed" };

function Card({ h, i }) {
  const [ref, inView] = useInView();
  return (
    <li ref={ref} className={`hack ${h.kind} ${inView ? "in" : ""}`} style={{ "--i": i }}>
      <div className="hack-top">
        <span className={`hack-result ${h.kind}`}>
          {h.kind === "win" && (
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3" /></svg>
          )}
          {h.result}
        </span>
        <span className="hack-when">{h.when}</span>
      </div>
      <h3>{h.name}</h3>
      <p className="hack-org">{h.org} · {h.length}</p>
      <p className="hack-detail">{h.detail}</p>
      <span className="hack-kind" aria-hidden="true">{LABEL[h.kind]}</span>
    </li>
  );
}

export default function Hackathons() {
  const list = profile.hackathons;
  const stats = profile.hackathonStats ?? [];

  return (
    <section className="section hacks" id="hackathons">
      <div className="wrap">
        <div className="sec-head">
          <SplitHeading text="Hackathons." />
          <p>Where I learn fastest: 36-hour sprints, strangers becoming teammates, and one hackathon I helped run myself.</p>
        </div>

        <dl className="hack-stats">
          {stats.map((st) => (
            <div key={st.label}><dt>{st.label}</dt><dd>{st.value}</dd></div>
          ))}
        </dl>

        <ol className="hack-list">
          {list.map((h, i) => <Card key={h.name} h={h} i={i} />)}
        </ol>
      </div>
    </section>
  );
}
