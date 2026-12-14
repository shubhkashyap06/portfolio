import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../hooks";

/** Wraps a button/link so it leans toward the cursor, then springs back. */
export default function Magnetic({ children, strength = 0.28 }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || !window.matchMedia("(pointer: fine)").matches) return;
    const move = (e) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      el.style.transition = "transform 0.15s ease-out";
      el.style.transform = `translate(${dx * strength}px, ${dy * strength * 1.2}px)`;
    };
    const leave = () => {
      el.style.transition = "transform 0.7s cubic-bezier(0.2, 1.4, 0.4, 1)";
      el.style.transform = "";
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [strength]);
  return <span className="magnetic" ref={ref}>{children}</span>;
}
