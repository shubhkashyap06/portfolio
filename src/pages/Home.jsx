import { useEffect } from "react";
import { profile } from "../data/profile.js";
import Hero from "../components/Hero.jsx";
import Skills from "../components/Skills.jsx";
import MacScreen from "../components/MacScreen.jsx";
import Experience from "../components/Experience.jsx";
import Contact from "../components/Contact.jsx";

// Short on purpose: intro → stack → work → experience → contact.
// The full story lives in the 3D "World of Shubh" page (public/journey).
export default function Home({ ready }) {
  useEffect(() => {
    document.title = `${profile.name} — ${profile.about.sub.replace(/\.$/, "")}`;
  }, []);
  return (
    <>
      <Hero ready={ready} />
      <Skills />
      <MacScreen />
      <Experience />
      <Contact />
    </>
  );
}
