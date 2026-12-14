import { useEffect, useState } from "react";
import { scrollToId } from "../hooks";

/*  A tiny router: real paths in production (/projects/evodoc-platform),
    hash routes when VITE_ROUTER=hash (used for the single-file preview). */
const HASH = import.meta.env.VITE_ROUTER === "hash";

const toHash = (path) =>
  path === "/projects" ? "#all-projects" : path.startsWith("/projects/") ? `#project-${path.slice(10)}` : "";
const fromHash = (h) =>
  h === "#all-projects" ? "/projects" : h.startsWith("#project-") ? `/projects/${h.slice(9)}` : "/";

export const currentPath = () =>
  HASH ? fromHash(window.location.hash) : window.location.pathname.replace(/\/+$/, "") || "/";

export const hrefFor = (to) => (HASH ? toHash(to) || "#" : to);

let pendingSection = null;
export const consumePendingSection = () => {
  const s = pendingSection;
  pendingSection = null;
  return s;
};

export function navigate(to) {
  if (to === currentPath()) return;
  if (HASH) {
    const h = toHash(to);
    if (h) window.location.hash = h;
    else {
      history.pushState(null, "", window.location.pathname + window.location.search);
      window.dispatchEvent(new Event("routechange"));
    }
  } else {
    history.pushState(null, "", to);
    window.dispatchEvent(new Event("routechange"));
  }
}

/** Scroll to a section on the home page, navigating home first if needed. */
export function goSection(id) {
  if (currentPath() === "/") scrollToId(id);
  else {
    pendingSection = id;
    navigate("/");
  }
}

export function usePath() {
  const [path, setPath] = useState(currentPath);
  useEffect(() => {
    const update = () => setPath(currentPath());
    window.addEventListener("popstate", update);
    window.addEventListener("hashchange", update);
    window.addEventListener("routechange", update);
    return () => {
      window.removeEventListener("popstate", update);
      window.removeEventListener("hashchange", update);
      window.removeEventListener("routechange", update);
    };
  }, []);
  return path;
}

export function Link({ to, children, className, ...rest }) {
  const onClick = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    navigate(to);
  };
  return (
    <a href={hrefFor(to)} className={className} onClick={onClick} {...rest}>
      {children}
    </a>
  );
}
