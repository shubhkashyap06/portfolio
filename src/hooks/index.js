import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Buttery smooth scrolling (Lenis) ---------- */
export function useSmoothScroll(enabled = true) {
  useEffect(() => {
    if (!enabled || !Lenis || prefersReducedMotion()) return;
    const lenis = new Lenis({ lerp: 0.085, smoothWheel: true, wheelMultiplier: 0.95 });
    window.__lenis = lenis;
    let id = requestAnimationFrame(function raf(t) {
      lenis.raf(t);
      id = requestAnimationFrame(raf);
    });
    return () => {
      cancelAnimationFrame(id);
      lenis.destroy();
      window.__lenis = null;
    };
  }, [enabled]);
}

export function scrollToId(id) {
  const el = id === "top" ? 0 : document.getElementById(id);
  if (el === null) return;
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: -16, duration: 1.4 });
  else if (el === 0) window.scrollTo({ top: 0, behavior: "smooth" });
  else el.scrollIntoView({ behavior: "smooth" });
}

/* ---------- Element enters the viewport ---------- */
export function useInView(options = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  const { once = true, rootMargin = "0px 0px -12% 0px", threshold = 0 } = options;
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) io.disconnect();
        } else if (!once) setInView(false);
      },
      { rootMargin, threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [once, rootMargin, threshold]);
  return [ref, inView];
}

/* ---------- 0 → 1 progress as an element scrolls through the screen ---------- */
export function useScrollProgress({ start = 0.8, end = 0.35 } = {}) {
  const ref = useRef(null);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) return setProgress(1);
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // starts when the top hits `start` of the viewport, ends when the bottom reaches `end`
      const from = vh * start;
      const to = vh * end;
      const total = r.height + (from - to);
      const p = Math.min(1, Math.max(0, (from - r.top) / total));
      setProgress(p);
    };
    const onScroll = () => frame || (frame = requestAnimationFrame(update));
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [start, end]);
  return [ref, progress];
}

/* ---------- Light / dark theme ---------- */
export function useTheme() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem("theme");
      if (saved) return saved;
    } catch {}
    return "dark"; // black by default; visitors can switch to light
  });
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch {}
  }, [theme]);
  return [theme, () => setTheme((t) => (t === "dark" ? "light" : "dark"))];
}

/* ---------- Live clock in your time zone ---------- */
export function useClock(timeZone) {
  const fmt = () =>
    new Intl.DateTimeFormat("en-IN", { hour: "numeric", minute: "2-digit", hour12: true, timeZone }).format(new Date());
  const [time, setTime] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setTime(fmt()), 15000);
    return () => clearInterval(id);
  }, [timeZone]);
  return time;
}

/* ---------- Typewriter that cycles through phrases ---------- */
export function useTypewriter(words, { type = 55, erase = 30, hold = 1600 } = {}) {
  const [text, setText] = useState(prefersReducedMotion() ? words[0] : "");
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let i = 0, len = 0, dir = 1, t;
    const step = () => {
      const word = words[i];
      len += dir;
      setText(word.slice(0, len));
      if (dir === 1 && len === word.length) { dir = -1; t = setTimeout(step, hold); return; }
      if (dir === -1 && len === 0) { dir = 1; i = (i + 1) % words.length; }
      t = setTimeout(step, dir === 1 ? type : erase);
    };
    t = setTimeout(step, 400);
    return () => clearTimeout(t);
  }, [words, type, erase, hold]);
  return text;
}
