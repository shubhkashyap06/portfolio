import { profile } from "../data/profile.js";
import { goSection, Link } from "../lib/router.jsx";
import { WORLD_URL } from "../lib/world.js";
import "./scene/shubh-footer.js"; // defines <shubh-footer>
import ErrorRunner from "./ErrorRunner.jsx";

const LINKS = { about: "About", skills: "Skills", experience: "Experience", contact: "Contact" };

// variant "projects": the project pages get a playable footer instead of the animated scene
export default function Footer({ variant = "home" }) {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <div>
            <p className="footer-brand">{profile.name}.</p>
            <p className="muted">{profile.about.sub}</p>
          </div>
          <nav className="footer-links" aria-label="Footer">
            {Object.entries(LINKS).map(([id, label]) => (
              <button key={id} onClick={() => goSection(id)}>{label}</button>
            ))}
            <Link to="/projects">Projects</Link>
            <a href={WORLD_URL}>World of {profile.firstName}</a>
          </nav>
          <div className="footer-meta">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <div className="footer-socials">
              {profile.socials.map((s) => <a key={s.label} href={s.url} target="_blank" rel="noreferrer">{s.label}</a>)}
            </div>
          </div>
        </div>
      </div>

      {variant === "projects" ? (
        <ErrorRunner />
      ) : (
        /* Animated scene: poke the character for coffee. Try accent="#F5C518" for yellow glasses. */
        <shubh-footer accent="#111111" speed="1"></shubh-footer>
      )}
    </footer>
  );
}
