import { useEffect, useRef, useState } from "react";
import { profile } from "../data/profile.js";
import { prefersReducedMotion, useClock, useScrollProgress } from "../hooks";
import { Link } from "../lib/router.jsx";
import { addressOf, initialsOf, primaryLink, projects } from "../lib/projects.js";
import ProjectMedia from "./ProjectMedia.jsx";
import MoreBuilds from "./MoreBuilds.jsx";
import SplitHeading from "./SplitHeading.jsx";

const CYCLE_MS = 7000;

/** macOS-style dock: icons swell as the pointer passes over them. */
function useDockMagnify(ref) {
  useEffect(() => {
    const dock = ref.current;
    if (!dock || prefersReducedMotion() || !window.matchMedia("(pointer: fine)").matches) return;
    const icons = () => [...dock.querySelectorAll(".dock-icon")];
    const move = (e) => {
      for (const el of icons()) {
        const r = el.getBoundingClientRect();
        const d = Math.abs(e.clientX - (r.left + r.width / 2));
        const k = Math.max(0, 1 - d / 140);
        el.style.setProperty("--mag", (1 + k * 0.55).toFixed(3));
      }
    };
    const leave = () => icons().forEach((el) => el.style.setProperty("--mag", 1));
    dock.addEventListener("pointermove", move);
    dock.addEventListener("pointerleave", leave);
    return () => {
      dock.removeEventListener("pointermove", move);
      dock.removeEventListener("pointerleave", leave);
    };
  }, [ref]);
}

export default function MacScreen() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [hovering, setHovering] = useState(false);
  const [stageRef, progress] = useScrollProgress({ start: 1, end: 0.75 });
  const dockRef = useRef(null);
  const time = useClock(profile.timezone);
  useDockMagnify(dockRef);

  // Cycle through projects until the visitor picks one
  useEffect(() => {
    if (!auto || hovering || prefersReducedMotion()) return;
    const id = setInterval(() => setActive((a) => (a + 1) % projects.length), CYCLE_MS);
    return () => clearInterval(id);
  }, [auto, hovering]);

  const pick = (i) => {
    setActive(i);
    setAuto(false);
  };
  const p = projects[active];
  const lid = Math.min(1, progress / 0.55);

  return (
    <section className="section work" id="work">
      <div className="wrap">
        <div className="sec-head">
          <SplitHeading text="Selected work." />
          <p>
            My three best builds. Pick one from the dock to preview it; each has its own page with the story behind it.{" "}
            <Link to="/projects" className="inline-link">See all projects</Link>
          </p>
        </div>
      </div>

      <div className="mac-stage" ref={stageRef} style={{ "--lid": lid }}
        onMouseEnter={() => setHovering(true)} onMouseLeave={() => setHovering(false)}>
        <div className="mac">
          <div className="mac-lid">
            <div className="mac-screen">
              <span className="mac-cam" aria-hidden="true" />
              <div className="mac-desktop" style={{ "--c": p.color }}>
                <div className="mac-menubar">
                  <span className="mb-logo" aria-hidden="true" />
                  <b>Projects</b>
                  <span className="mb-hide">File</span>
                  <span className="mb-hide">View</span>
                  <span className="mb-hide">Window</span>
                  <span className="mb-right">{time}</span>
                </div>

                <div className="mac-window" key={p.slug}>
                  <div className="win-bar">
                    <span className="win-dots" aria-hidden="true"><i /><i /><i /></span>
                    <span className="win-url">
                      <svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
                      <span className="win-addr">{addressOf(p)}</span>
                    </span>
                    <Link to={`/projects/${p.slug}`} className="win-open">Open project</Link>
                  </div>
                  <div className="win-body">
                    <ProjectMedia project={p} />
                  </div>
                </div>

                <div className="mac-dock" ref={dockRef} role="tablist" aria-label="Projects">
                  {projects.map((x, i) => (
                    <button key={x.slug} role="tab" aria-selected={i === active}
                      className={`dock-icon ${i === active ? "on" : ""}`} style={{ "--c": x.color }}
                      onClick={() => pick(i)}>
                      <span className="dock-label">{x.title}</span>
                      <span className="dock-face">{initialsOf(x.title)}</span>
                      <i className="dock-dot" />
                    </button>
                  ))}
                  <span className="dock-sep" aria-hidden="true" />
                  <Link to="/projects" className="dock-icon all" aria-label="All projects">
                    <span className="dock-label">All projects</span>
                    <span className="dock-face">
                      <svg viewBox="0 0 24 24"><rect x="4" y="4" width="6.5" height="6.5" rx="1.5" /><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" /><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" /><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" /></svg>
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <div className="mac-base" aria-hidden="true"><span /></div>
        </div>
      </div>

      <div className="wrap">
        <div className="mac-caption" key={p.slug}>
          <div>
            <p className="mc-meta">{p.role} · {p.year} · {p.status}</p>
            <h3>{p.title}</h3>
            <p className="mc-tag">{p.tagline}</p>
          </div>
          <div className="mc-actions">
            <Link to={`/projects/${p.slug}`} className="btn btn-solid">Read the story</Link>
            {primaryLink(p) && (
              <a href={primaryLink(p).href} target="_blank" rel="noreferrer" className="btn btn-line">
                {primaryLink(p).label}
                <svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9" /></svg>
              </a>
            )}
          </div>
        </div>
        <div className="mac-tabs" role="tablist" aria-label="Choose a project">
          {projects.map((x, i) => (
            <button key={x.slug} role="tab" aria-selected={i === active} onClick={() => pick(i)}
              className={i === active ? "on" : ""} style={{ "--c": x.color }}>
              <em>{x.title}</em>
              <span className="tab-track">
                <span className="tab-fill" key={`${active}-${auto}`} style={{
                  animationDuration: `${CYCLE_MS}ms`,
                  animationPlayState: auto && !hovering ? "running" : "paused",
                }} />
              </span>
            </button>
          ))}
        </div>
        <MoreBuilds />
      </div>
    </section>
  );
}
