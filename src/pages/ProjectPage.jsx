import { useEffect } from "react";
import { profile } from "../data/profile.js";
import { Link } from "../lib/router.jsx";
import { addressOf, findProject, posterOf, primaryLink, projects, videoOf } from "../lib/projects.js";
import VideoPlayer from "../components/VideoPlayer.jsx";
import Magnetic from "../components/Magnetic.jsx";
import { useInView } from "../hooks";

function StoryBlock({ heading, body }) {
  const [ref, inView] = useInView();
  return (
    <section ref={ref} className={`story-block ${inView ? "in" : ""}`}>
      <h2>{heading}</h2>
      <p>{body}</p>
    </section>
  );
}

export default function ProjectPage({ slug }) {
  const p = findProject(slug);

  useEffect(() => {
    document.title = p ? `${p.title} — ${profile.name}` : `Project not found — ${profile.name}`;
  }, [p]);

  if (!p) {
    return (
      <div className="page wrap notfound">
        <h1>That project isn't here.</h1>
        <p>It may have been renamed. Have a look at everything instead.</p>
        <Link to="/projects" className="btn btn-solid">See all projects</Link>
      </div>
    );
  }

  const idx = projects.indexOf(p);
  const next = projects[(idx + 1) % projects.length];
  const meta = [
    ["Role", p.role],
    ["Year", p.year],
    ["Timeline", p.timeline],
    ["Team", p.team],
    ["Status", p.status],
  ].filter(([, v]) => v);
  const main = primaryLink(p);

  return (
    <article className="page project-page" style={{ "--c": p.color }}>
      <div className="wrap">
        <Link to="/projects" className="back-link">
          <svg viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
          All projects
        </Link>

        <header className="pp-head">
          <p className="pp-meta-line"><span className="pp-swatch" />{p.role} · {p.year}</p>
          <h1 className="pp-title">{p.title}</h1>
          <p className="pp-tag">{p.tagline}</p>
          <div className="pp-actions">
            {main && (
              <Magnetic>
                <a className="btn btn-solid" href={main.href} target="_blank" rel="noreferrer">
                  {main.label}
                  <svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9" /></svg>
                </a>
              </Magnetic>
            )}
            {p.live && p.repo && (
              <Magnetic>
                <a className="btn btn-line" href={p.repo} target="_blank" rel="noreferrer">Source code</a>
              </Magnetic>
            )}
          </div>
        </header>

        <div className="pp-window">
          <div className="win-bar">
            <span className="win-dots" aria-hidden="true"><i /><i /><i /></span>
            <span className="win-url"><span className="win-addr">{addressOf(p)}</span></span>
            {main && <a className="win-open" href={main.href} target="_blank" rel="noreferrer">{p.live ? "Open live" : "Open repo"}</a>}
          </div>
          <VideoPlayer key={p.slug} src={videoOf(p)} poster={posterOf(p)} youtube={p.youtube} project={p} />
        </div>

        <dl className="pp-facts" style={{ "--cols": Math.min(4, meta.length) }}>
          {meta.map(([k, v]) => (
            <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
          ))}
          <div className="pp-stack"><dt>Stack</dt><dd>{p.stack.map((s) => <span key={s}>{s}</span>)}</dd></div>
        </dl>

        {p.highlights?.length > 0 && (
          <div className="pp-highlights">
            {p.highlights.map((h) => (
              <div key={h.label}><strong>{h.value}</strong><span>{h.label}</span></div>
            ))}
          </div>
        )}

        <div className="pp-story">
          {p.story.map((b) => <StoryBlock key={b.heading} {...b} />)}
        </div>

        <Link to={`/projects/${next.slug}`} className="next-project" style={{ "--c": next.color }}>
          <span className="np-label">Next project</span>
          <span className="np-title">{next.title}</span>
          <svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </Link>
      </div>
    </article>
  );
}
