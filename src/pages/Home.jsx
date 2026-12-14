import { useEffect } from "react";
import { profile } from "../data/profile.js";
import Hero from "../components/Hero.jsx";
import Journey from "../components/Journey.jsx";
import Ride from "../components/Ride.jsx";
import Hackathons from "../components/Hackathons.jsx";
import MacScreen from "../components/MacScreen.jsx";
import Skills from "../components/Skills.jsx";
import Contact from "../components/Contact.jsx";

export default function Home({ ready, onAsk }) {
  useEffect(() => {
    document.title = `${profile.name} — ${profile.role}`;
  }, []);
  return (
    <>
      <Hero ready={ready} onAsk={onAsk} />
      <Journey />
      <Ride />
      <Hackathons />
      <MacScreen />
      <Skills />
      <Contact />
    </>
  );
}
