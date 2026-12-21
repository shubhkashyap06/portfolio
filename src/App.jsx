import { useEffect, useState } from "react";
import { prefersReducedMotion, scrollToId, useSmoothScroll, useTheme } from "./hooks";
import { consumePendingSection, usePath } from "./lib/router.jsx";
import { findProject } from "./lib/projects.js";
import Preloader from "./components/Preloader.jsx";
import Nav from "./components/Nav.jsx";
import Footer from "./components/Footer.jsx";
import FitCheck from "./components/FitCheck.jsx";
import AskAI from "./components/AskAI.jsx";
import Home from "./pages/Home.jsx";
import ProjectsPage from "./pages/ProjectsPage.jsx";
import ProjectPage from "./pages/ProjectPage.jsx";

// Show the intro once per visit
const seenIntro = () => {
  try {
    if (sessionStorage.getItem("intro")) return true;
    sessionStorage.setItem("intro", "1");
  } catch {}
  return false;
};

const projectSlug = (path) => path.match(/^\/projects\/([\w-]+)$/)?.[1];
const labelFor = (path) =>
  path === "/" ? "Home" : path === "/projects" ? "All projects" : findProject(projectSlug(path))?.title ?? "";

export default function App() {
  const path = usePath();
  const [shown, setShown] = useState(path);
  const [curtain, setCurtain] = useState("idle"); // idle → cover → reveal → idle
  const [skipIntro] = useState(() => prefersReducedMotion() || seenIntro());
  const [ready, setReady] = useState(false);
  const [askOpen, setAskOpen] = useState(false);
  const [theme, toggleTheme] = useTheme();
  useSmoothScroll(ready);

  // Page change: curtain covers, page swaps underneath, curtain lifts
  useEffect(() => {
    if (path === shown) return;
    const quick = prefersReducedMotion();
    setCurtain("cover");
    const swap = setTimeout(() => {
      setShown(path);
      if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true, force: true });
      window.scrollTo(0, 0);
      setCurtain("reveal");
      const section = consumePendingSection();
      if (section) setTimeout(() => scrollToId(section), 500);
    }, quick ? 0 : 650);
    const done = setTimeout(() => setCurtain("idle"), quick ? 0 : 1500);
    return () => {
      clearTimeout(swap);
      clearTimeout(done);
    };
  }, [path]); // eslint-disable-line react-hooks/exhaustive-deps

  const slug = projectSlug(shown);
  const page =
    shown === "/" ? <Home ready={ready} onAsk={() => setAskOpen(true)} />
    : shown === "/projects" ? <ProjectsPage />
    : <ProjectPage slug={slug} />;

  return (
    <div className={ready ? "app ready" : "app loading"}>
      <div className="grain" aria-hidden="true" />
      <Preloader skip={skipIntro} onDone={() => setReady(true)} />
      <div className={`curtain ${curtain}`} aria-hidden="true">
        <span>{labelFor(path)}</span>
      </div>
      <a className="skip-link" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById("main")?.focus(); }}>Skip to content</a>
      <Nav theme={theme} onToggleTheme={toggleTheme} />
      <main id="main" tabIndex={-1} key={shown}>{page}</main>
      <FitCheck />
      <Footer variant={shown.startsWith("/projects") ? "projects" : "home"} />
      <AskAI open={askOpen} setOpen={setAskOpen} />
    </div>
  );
}
