import { useEffect, useRef, useState } from "react";
import { profile } from "../data/profile.js";
import { scrollToId } from "../hooks";

/* A tiny endless runner for the project pages' footer: a pixel developer (glasses, hoodie)
   jumps over real-world errors. It plays itself until you press Jump (Space / ↑ / tap),
   then it's your run: hit an error and it's game over. Best score is kept in this browser. */

const ERRORS = ["404", "500", "NaN", "null", "CORS", "undefined", "TypeError", "EOF", "OOM", "{ }", "!==", "segfault", "418", "ENOENT", ";;", "merge conflict"];

// 12 × 14 pixel sprite, two running frames + a jump frame. "#" = pixel, "o" = lens (left empty)
const HEAD = [
  "...#####....",
  "..#######...",
  "..########..",
  "..##oo#oo#..",
  "..########..",
  "...######...",
  "....####....",
  "..########..",
  ".##########.",
  ".#.######.#.",
  "...######...",
];
const LEGS = [
  ["...##..##...", "..##....##..", "..#......#.."],
  ["....####....", "....##.#....", "....#..#...."],
  ["...######...", "..##....##..", "............"],
];
const PX = 3;
const SPRITE_W = 12 * PX, SPRITE_H = 14 * PX;

const bestKey = "errorRunnerBest";
const readBest = () => { try { return Number(localStorage.getItem(bestKey)) || 0; } catch { return 0; } };
const saveBest = (v) => { try { localStorage.setItem(bestKey, String(v)); } catch {} };

export default function ErrorRunner() {
  const wrap = useRef(null);
  const canvas = useRef(null);
  const api = useRef(null);
  const [mode, setMode] = useState("demo"); // demo | play | over
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(readBest);
  const [hit, setHit] = useState("");

  useEffect(() => {
    const cv = canvas.current, box = wrap.current;
    const ctx = cv.getContext("2d");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0, H = 0, ground = 0, dpr = 1;
    let raf = 0, last = 0, visible = false;
    const s = { mode: "demo", y: 0, vy: 0, speed: 300, dist: 0, next: 300, obs: [], specks: [], frame: 0, t: 0, score: 0, dead: null };

    const resize = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      W = box.clientWidth;
      H = window.innerWidth < 600 ? 140 : 170;
      cv.width = W * dpr; cv.height = H * dpr;
      cv.style.height = `${H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ground = H - 26;
      s.specks = Array.from({ length: Math.ceil(W / 46) }, (_, i) => ({ x: i * 46 + Math.random() * 30, w: 3 + Math.random() * 7 }));
      draw();
    };

    const runnerX = () => Math.min(90, W * 0.08 + 20);
    const font = "600 15px 'JetBrains Mono', ui-monospace, monospace";

    const spawn = () => {
      ctx.font = font;
      const stacked = s.speed > 380 && Math.random() < 0.22;
      const pick = () => ERRORS[Math.floor(Math.random() * (s.speed > 420 ? ERRORS.length : ERRORS.length - 1))];
      const lines = stacked ? [pick(), pick()] : [pick()];
      const w = Math.max(...lines.map((t) => ctx.measureText(t).width)) + 4;
      s.obs.push({ x: W + 20, lines, w, h: lines.length * 18 });
      s.next = s.dist + 260 + Math.random() * 300 + s.speed * 0.35;
    };

    const jump = () => { if (s.y >= 0) s.vy = -680; };

    const reset = (mode) => {
      s.mode = mode; s.obs = []; s.dist = 0; s.score = 0; s.speed = 300; s.next = 380; s.y = 0; s.vy = 0; s.dead = null;
      setMode(mode); setScore(0); setHit("");
    };

    const press = () => {
      if (s.mode === "over") reset("play");
      else if (s.mode === "demo") { s.mode = "play"; s.score = 0; s.dist = 0; s.next = Math.max(s.next, 300); setMode("play"); setScore(0); }
      jump();
      kick();
    };
    api.current = { press };

    const step = (dt) => {
      s.t += dt;
      s.speed = Math.min(680, s.speed + dt * 9);
      const dx = s.speed * dt;
      s.dist += dx;
      if (s.dist > s.next) spawn();
      for (const o of s.obs) o.x -= dx;
      s.obs = s.obs.filter((o) => o.x + o.w > -10);
      for (const k of s.specks) { k.x -= dx; if (k.x < -10) k.x += W + 20; }

      // physics
      s.vy += 2600 * dt;
      s.y = Math.min(0, s.y + s.vy * dt);
      if (s.y === 0) s.vy = 0;

      const rx = runnerX();
      // demo: jump on its own, a little before each error
      if (s.mode === "demo") {
        const o = s.obs.find((o) => o.x + o.w > rx);
        if (o && s.y === 0 && o.x - (rx + SPRITE_W) < s.speed * 0.2 + o.w * 0.25) jump();
      }
      // collision (a forgiving box)
      if (s.mode === "play") {
        const top = ground - SPRITE_H + s.y + 6, bottom = ground + s.y, left = rx + 6, right = rx + SPRITE_W - 6;
        for (const o of s.obs) {
          if (right > o.x + 2 && left < o.x + o.w - 2 && bottom > ground - o.h + 3 && top < ground) {
            s.mode = "over"; s.dead = o;
            const final = Math.floor(s.score);
            setMode("over"); setHit(o.lines.join(" "));
            if (final > readBest()) { saveBest(final); setBest(final); }
            break;
          }
        }
        s.score += dt * (s.speed / 30);
        const sc = Math.floor(s.score);
        if (sc !== s.lastShown) { s.lastShown = sc; setScore(sc); }
      }
      s.frame = s.y < 0 ? 2 : Math.floor(s.t * 12) % 2;
    };

    const draw = () => {
      const ink = "#f2f2f0";
      ctx.clearRect(0, 0, W, H);
      // ground
      ctx.fillStyle = "rgba(242,242,240,0.35)";
      ctx.fillRect(0, ground, W, 1);
      ctx.fillStyle = "rgba(242,242,240,0.22)";
      for (const k of s.specks) ctx.fillRect(k.x, ground + 6 + (k.w % 3), k.w, 1);
      // errors
      ctx.font = font; ctx.textBaseline = "alphabetic";
      for (const o of s.obs) {
        const hitThis = s.dead === o;
        ctx.fillStyle = hitThis ? "#ff5a4e" : ink;
        o.lines.forEach((t, i) => ctx.fillText(t, o.x + 2, ground - 4 - (o.lines.length - 1 - i) * 18));
      }
      // runner
      const rx = runnerX(), top = ground - SPRITE_H + s.y;
      const rows = [...HEAD, ...LEGS[s.mode === "over" ? 2 : s.frame]];
      ctx.fillStyle = s.mode === "over" ? "#ff5a4e" : ink;
      rows.forEach((row, ry) => {
        for (let cx = 0; cx < row.length; cx++) if (row[cx] === "#") ctx.fillRect(rx + cx * PX, top + ry * PX, PX, PX);
      });
      if (s.mode === "over") {
        ctx.font = "600 13px 'JetBrains Mono', ui-monospace, monospace";
        ctx.fillStyle = "#ff5a4e";
        ctx.fillText(`Uncaught ${s.dead.lines.join(" ")} · press Jump to retry`, rx + SPRITE_W + 14, top + 12);
      }
    };

    const loop = (now) => {
      const dt = Math.max(0, Math.min(0.034, (now - last) / 1000)); // a first frame can be stamped slightly early
      last = now;
      if (s.mode !== "over") step(dt);
      draw();
      raf = visible && !document.hidden && s.mode !== "over" ? requestAnimationFrame(loop) : 0;
    };
    const kick = () => {
      if (raf || !visible || document.hidden) return;
      if (reduced && s.mode === "demo") return draw(); // no autoplay for reduced motion
      last = performance.now();
      raf = requestAnimationFrame(loop);
    };

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) kick(); }, { threshold: 0.1 });
    io.observe(box);
    const ro = new ResizeObserver(resize);
    ro.observe(box);
    const onVis = () => kick();
    document.addEventListener("visibilitychange", onVis);
    // keyboard only while the game is on screen, and never while typing
    const onKey = (e) => {
      if (!visible || !["Space", "ArrowUp", "KeyW"].includes(e.code)) return;
      if (e.target.closest?.("input, textarea, select, button, a, [contenteditable]")) return;
      e.preventDefault();
      press();
    };
    window.addEventListener("keydown", onKey);
    resize();
    return () => {
      io.disconnect(); ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("keydown", onKey);
      cancelAnimationFrame(raf);
    };
  }, []);

  const label = mode === "over" ? "Play again" : mode === "demo" ? "Jump to play" : "Jump";
  const gh = profile.socials.find((x) => x.label === "GitHub")?.url;
  const li = profile.socials.find((x) => x.label === "LinkedIn")?.url;

  return (
    <div className="runner">
      <div className="wrap">
        <div ref={wrap} className="runner-stage" onPointerDown={(e) => { e.preventDefault(); api.current?.press(); }}>
          <canvas ref={canvas} role="img" aria-label="A small game: a pixel developer jumping over errors like 404, NaN and CORS" />
        </div>
        <div className="runner-bar">
          <a href={`mailto:${profile.email}`}>{profile.email} <span aria-hidden="true">↗</span></a>
          <span className="runner-socials">
            {gh && <a href={gh} target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>}
            {li && <a href={li} target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>}
          </span>
          <button className="runner-top" onClick={() => scrollToId("top")}>Back to top <span aria-hidden="true">↑</span></button>
          <div className={`runner-box ${mode}`}>
            <button onClick={() => api.current?.press()}>{label}</button>
            <span className="runner-score" aria-live="polite">
              {mode === "over" && hit ? <em>hit {hit}</em> : null}
              <b>{score}</b> Best {best}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
