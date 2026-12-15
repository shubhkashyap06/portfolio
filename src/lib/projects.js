import { profile } from "../data/profile.js";

export const projects = profile.projects;
export const findProject = (slug) => projects.find((p) => p.slug === slug);

/** Demo video path, only when the project sets `video` (no guessing, so no 404s). */
export const videoOf = (p) => p.video ?? null;
/** Small silent loop for the laptop mockup and project cards; falls back to the full video. */
export const previewOf = (p) => p.preview ?? p.video ?? null;
export const posterOf = (p) => p.poster ?? undefined;

/** Where a project's main button should go: the live site if there is one, else the source. */
export const primaryLink = (p) =>
  p.live ? { href: p.live, label: "Visit live site" } : p.repo ? { href: p.repo, label: "View source" } : null;

export const hostOf = (url) => {
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return "";
  }
};

/** Short address for the fake browser bar: live host, else github.com/owner/repo. */
export const addressOf = (p) => {
  if (p.live) return hostOf(p.live);
  try {
    const u = new URL(p.repo);
    return `${u.host}${u.pathname}`.replace(/\/$/, "");
  } catch {
    return p.slug;
  }
};

export const initialsOf = (title) =>
  title.replace(/[[\]]/g, "").split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join("");
