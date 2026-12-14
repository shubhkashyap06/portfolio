import { useEffect, useRef, useState } from "react";
import SplitHeading from "./SplitHeading.jsx";

// The 3D ride is a separate static page (public/journey/index.html), so its WebGL
// code never loads unless someone asks for it.
export const JOURNEY_URL = `${import.meta.env.BASE_URL}journey/index.html`;

const canPlayInline = () =>
  window.matchMedia("(min-width: 760px)").matches && window.matchMedia("(min-height: 520px)").matches;

export default function Ride() {
  const [on, setOn] = useState(false);
  const frameRef = useRef(null);
  const boxRef = useRef(null);

  // Pause the ride while it's scrolled out of view, so it doesn't eat battery or frames.
  useEffect(() => {
    if (!on) return;
    const box = boxRef.current;
    const post = (msg) => frameRef.current?.contentWindow?.postMessage(msg, window.location.origin);
    const io = new IntersectionObserver(([e]) => post(e.isIntersecting ? "journey:resume" : "journey:pause"), { threshold: 0.15 });
    io.observe(box);
    return () => io.disconnect();
  }, [on]);

  const start = (e) => {
    if (!canPlayInline()) return; // small screens follow the link to the full-screen ride
    e.preventDefault();
    setOn(true);
  };

  return (
    <section className="section ride" id="ride">
      <div className="wrap">
        <div className="sec-head">
          <SplitHeading text="Or ride it." />
          <p>The same story as a 3D mountain road. It climbs when things went well and drops when they didn't. About two minutes on autopilot, or drive it yourself.</p>
        </div>

        <div className={`ride-box ${on ? "on" : ""}`} ref={boxRef}>
          {on ? (
            <>
              <iframe ref={frameRef} src={JOURNEY_URL} title="Shubh's journey, a 3D ride"
                allow="fullscreen" onLoad={(e) => e.currentTarget.focus({ preventScroll: true })} />
            </>
          ) : (
            <a className="ride-poster" href={JOURNEY_URL} onClick={start} aria-label="Start the 3D ride">
              <svg className="ride-hills" viewBox="0 0 1200 500" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
                <path className="h3" d="M0 300 L120 210 L230 260 L360 150 L470 230 L600 120 L720 220 L850 140 L980 240 L1100 170 L1200 230 V500 H0Z" />
                <path className="h2" d="M0 360 L150 290 L300 330 L430 250 L560 320 L700 260 L840 330 L980 270 L1200 330 V500 H0Z" />
                <path className="h1" d="M0 420 C200 380 320 440 520 400 S860 350 1200 410 V500 H0Z" />
                <path className="road" d="M0 470 C220 440 360 470 560 440 S900 400 1200 430" />
                <path className="lane" d="M0 470 C220 440 360 470 560 440 S900 400 1200 430" />
              </svg>
              <span className="ride-sign">
                <span className="hi">यात्रा</span>
                <span className="en">THE JOURNEY</span>
                <span className="sub">8th class → JEE → SRM → hackathons → EvoDoc → next station</span>
              </span>
              <span className="ride-play">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg>
                Start the ride
              </span>
              <span className="ride-keys">Laptop: arrow keys · Phone: on-screen pedals</span>
            </a>
          )}
        </div>
        {on && (
          <div className="ride-ctrl">
            <span className="ride-tip">Click the ride, then use ← → or A / D</span>
            <a className="ride-chip" href={JOURNEY_URL}>Full screen</a>
            <button className="ride-chip" onClick={() => setOn(false)}>Close the ride</button>
          </div>
        )}
      </div>
    </section>
  );
}
