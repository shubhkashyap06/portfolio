import { useEffect, useState } from "react";
import { profile } from "../data/profile.js";
import { Link } from "../lib/router.jsx";
import { addressOf, projects } from "../lib/projects.js";
import ProjectMedia from "../components/ProjectMedia.jsx";
import MoreBuilds from "../components/MoreBuilds.jsx";

function ProjectCard({ p }) {
  const [hover, setHover] = useState(false);
  return (
    <li>
      <Link to={`/projects/${p.slug}`} className="pcard" style={{ "--c": p.color }}
        onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
        onFocus={() => setHover(true)} onBlur={() => setHover(false)}>
        <div className="pcard-window">
          <div className="win-bar">
            <span className="win-dots" aria-hidden="true"><i /><i /><i /></span>
            <span className="win-url"><span className="win-addr">{addressOf(p)}</span></span>
          </div>
          <div className="win-body">
            {/* videos only play while hovered, to keep the page light */}
            <ProjectMedia project={p} play={hover} />
          </div>
        </div>
        <div className="pcard-text">
          <div>
            <h2>{p.title}</h2>
            <p className="pcard-meta">{p.role} · {p.year} · {p.status}</p>
          </div>
          <p className="pcard-tag">{p.tagline}</p>
          <div className="stack">{p.stack.map((s) => <span key={s}>{s}</span>)}</div>
          <span className="pcard-cta">
            Read the story
            <svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </span>
        </div>
      </Link>
    </li>
  );
}

export default function ProjectsPage() {
  useEffect(() => {
    document.title = `Projects — ${profile.name}`;
  }, []);
  return (
    <div className="page projects-page">
      <div className="wrap">
        <Link to="/" className="back-link">
          <svg viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
          Home
        </Link>
        <header className="pl-head">
          <h1>All projects.</h1>
          <p>{projects.length} featured builds with the story behind each, plus smaller ones below. Everything is on GitHub.</p>
        </header>
        <ul className="pcards">
          {projects.map((p) => <ProjectCard key={p.slug} p={p} />)}
        </ul>
        <MoreBuilds title="Also built" />
      </div>
    </div>
  );
}
