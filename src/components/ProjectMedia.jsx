import { useState } from "react";
import { initialsOf, posterOf, videoOf } from "../lib/projects.js";

/** A generated "website" preview in the project's colour, used until a real video exists. */
export function ProjectCover({ project }) {
  return (
    <div className="cover" style={{ "--c": project.color }} aria-hidden="true">
      <div className="cover-glow" />
      <div className="cover-nav">
        <span className="cover-logo">{initialsOf(project.title)}</span>
        <i /><i /><i />
        <span className="cover-pill" />
      </div>
      <div className="cover-hero">
        <p className="cover-title">{project.title.replace(/[[\]]/g, "")}</p>
        <p className="cover-tag">{project.stack.join("  /  ")}</p>
        <div className="cover-cta"><span /><span /></div>
      </div>
      <div className="cover-cards"><span /><span /><span /></div>
    </div>
  );
}

/** Muted looping video if public/videos/<slug>.mp4 exists, otherwise the generated cover. */
export default function ProjectMedia({ project, play = true }) {
  const src = videoOf(project);
  const [failed, setFailed] = useState(false);
  if (!src || failed || !play) return <ProjectCover project={project} />;
  return (
    <div className="media-video">
      <ProjectCover project={project} />
      <video
        key={src}
        src={src}
        poster={posterOf(project)}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        onError={() => setFailed(true)}
        onLoadedData={(e) => e.currentTarget.classList.add("ready")}
      />
    </div>
  );
}
