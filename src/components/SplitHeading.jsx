import { useInView } from "../hooks";

/** Heading whose words rise out of a mask when scrolled into view. */
export default function SplitHeading({ text, as: Tag = "h2", className = "" }) {
  const [ref, inView] = useInView();
  return (
    <Tag ref={ref} className={`split ${inView ? "in" : ""} ${className}`} aria-label={text}>
      {text.split(" ").map((w, i) => (
        <span className="split-mask" key={i} aria-hidden="true">
          <span className="split-word" style={{ "--i": i }}>{w}</span>
        </span>
      ))}
    </Tag>
  );
}
