import { useEffect, useState } from "react";
import { profile } from "../data/profile.js";

const DURATION = 1500;
const ease = (t) => 1 - Math.pow(1 - t, 3);

/** Counter 0 → 100, then a curtain lifts. Calls onDone as the curtain starts moving. */
export default function Preloader({ onDone, skip }) {
  const [n, setN] = useState(skip ? 100 : 0);
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(skip);

  useEffect(() => {
    if (skip) { onDone(); return; }
    let id, t0;
    const tick = (t) => {
      t0 ??= t;
      const k = Math.min(1, (t - t0) / DURATION);
      setN(Math.round(ease(k) * 100));
      if (k < 1) id = requestAnimationFrame(tick);
      else {
        setTimeout(() => setLeaving(true), 180);
        setTimeout(onDone, 420);
        setTimeout(() => setGone(true), 1300);
      }
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  if (gone) return null;
  return (
    <div className={`preloader ${leaving ? "leaving" : ""}`} aria-hidden="true">
      <div className="preloader-top">
        <span>{profile.name}</span>
        <span>Booting {profile.journey.at(-1).version}</span>
      </div>
      <div className="preloader-count">{String(n).padStart(2, "0")}</div>
      <div className="preloader-bar"><span style={{ transform: `scaleX(${n / 100})` }} /></div>
    </div>
  );
}
