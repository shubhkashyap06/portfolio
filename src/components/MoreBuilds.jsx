import { profile } from "../data/profile.js";

/** Compact list of smaller projects, each linking out. */
export default function MoreBuilds({ title = "More builds" }) {
  if (!profile.moreProjects?.length) return null;
  return (
    <div className="more">
      <h3 className="more-title">{title}</h3>
      <ul>
        {profile.moreProjects.map((m) => (
          <li key={m.title}>
            <a href={m.url} target="_blank" rel="noreferrer">
              <span className="more-name">{m.title}</span>
              <span className="more-note">{m.note}</span>
              <span className="more-stack">{m.stack}</span>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
