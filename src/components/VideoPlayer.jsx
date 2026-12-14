import { useEffect, useRef, useState } from "react";
import { ProjectCover } from "./ProjectMedia.jsx";

const fmt = (s) => {
  if (!Number.isFinite(s)) return "0:00";
  const m = Math.floor(s / 60);
  return `${m}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
};
const RATES = [1, 1.5, 2];

/** Custom video player: big play button, scrubber, time, speed, mute, fullscreen, keyboard shortcuts. */
export default function VideoPlayer({ src, poster, youtube, project }) {
  const wrapRef = useRef(null);
  const vidRef = useRef(null);
  const idleTimer = useRef(0);
  const [s, setS] = useState({ playing: false, t: 0, d: 0, buf: 0, muted: false, rate: 0, started: false, idle: false, err: false });
  const set = (patch) => setS((o) => ({ ...o, ...patch }));

  useEffect(() => () => clearTimeout(idleTimer.current), []);

  if (youtube) {
    return (
      <div className="vp vp-embed">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${youtube}?rel=0`}
          title={`${project.title} demo`}
          allow="accelerometer; autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  if (!src || s.err) {
    return (
      <div className="vp vp-empty">
        <ProjectCover project={project} />
        {(project.live || project.repo) && (
          <div className="vp-empty-msg">
            <p>Demo video coming soon</p>
            <a href={project.live || project.repo} target="_blank" rel="noreferrer" className="btn btn-solid">
              {project.live ? "Try the live site" : "Explore the code"}
            </a>
          </div>
        )}
      </div>
    );
  }

  const v = () => vidRef.current;
  const toggle = () => {
    const el = v();
    if (!el) return;
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  };
  const seek = (t) => {
    const el = v();
    if (el) el.currentTime = Math.max(0, Math.min(el.duration || 0, t));
  };
  const wake = () => {
    set({ idle: false });
    clearTimeout(idleTimer.current);
    idleTimer.current = setTimeout(() => set({ idle: true }), 2200);
  };
  const fullscreen = () => {
    const el = wrapRef.current;
    if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {});
    else el?.requestFullscreen?.().catch(() => {});
  };
  const onKey = (e) => {
    const k = e.key.toLowerCase();
    if (k === " " || k === "k") { e.preventDefault(); toggle(); }
    else if (k === "arrowright") { e.preventDefault(); seek(v().currentTime + 5); }
    else if (k === "arrowleft") { e.preventDefault(); seek(v().currentTime - 5); }
    else if (k === "m") { v().muted = !v().muted; }
    else if (k === "f") fullscreen();
    wake();
  };

  const pct = s.d ? (s.t / s.d) * 100 : 0;
  const bufPct = s.d ? (s.buf / s.d) * 100 : 0;

  return (
    <div ref={wrapRef} tabIndex={0} onKeyDown={onKey} onPointerMove={wake} onPointerDown={wake}
      className={`vp ${s.playing ? "playing" : "paused"} ${s.started ? "started" : ""} ${s.playing && s.idle ? "idle" : ""}`}
      aria-label={`${project.title} demo video. Space to play or pause, arrows to seek, F for fullscreen.`}>
      <video
        ref={vidRef}
        src={src}
        poster={poster}
        playsInline
        preload="metadata"
        onClick={toggle}
        onDoubleClick={fullscreen}
        onPlay={() => { set({ playing: true, started: true }); wake(); }}
        onPause={() => set({ playing: false, idle: false })}
        onTimeUpdate={(e) => set({ t: e.currentTarget.currentTime })}
        onLoadedMetadata={(e) => set({ d: e.currentTarget.duration })}
        onProgress={(e) => {
          const b = e.currentTarget.buffered;
          if (b.length) set({ buf: b.end(b.length - 1) });
        }}
        onVolumeChange={(e) => set({ muted: e.currentTarget.muted })}
        onError={() => set({ err: true })}
      />

      <button className="vp-big" onClick={toggle} aria-label={s.playing ? "Pause" : "Play demo"}>
        {s.playing ? (
          <svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14" /></svg>
        ) : (
          <svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg>
        )}
      </button>
      {!s.started && <p className="vp-hint">Watch the demo{s.d ? `, ${fmt(s.d)}` : ""}</p>}

      <div className="vp-bar">
        <button onClick={toggle} aria-label={s.playing ? "Pause" : "Play"}>
          {s.playing ? (
            <svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14" /></svg>
          ) : (
            <svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg>
          )}
        </button>
        <span className="vp-time">{fmt(s.t)} / {fmt(s.d)}</span>
        <div className="vp-track" style={{ "--pct": `${pct}%`, "--buf": `${bufPct}%` }}>
          <input type="range" min="0" max={s.d || 0} step="0.05" value={s.t}
            onChange={(e) => seek(Number(e.target.value))} aria-label="Seek" />
        </div>
        <button className="vp-rate" onClick={() => {
          const r = (s.rate + 1) % RATES.length;
          v().playbackRate = RATES[r];
          set({ rate: r });
        }} aria-label="Playback speed">{RATES[s.rate]}×</button>
        <button onClick={() => { v().muted = !v().muted; }} aria-label={s.muted ? "Unmute" : "Mute"}>
          {s.muted ? (
            <svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4zM17 9l4 6M21 9l-4 6" /></svg>
          ) : (
            <svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4zM17 8.5a5 5 0 0 1 0 7M19.5 6a8.5 8.5 0 0 1 0 12" /></svg>
          )}
        </button>
        <button onClick={fullscreen} aria-label="Fullscreen">
          <svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" /></svg>
        </button>
      </div>
    </div>
  );
}
