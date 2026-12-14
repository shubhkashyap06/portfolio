import { profile } from "../data/profile.js";

export const projects = profile.projects;
export const findProject = (slug) => projects.find((p) => p.slug === slug);

/** Video path: explicit `video`, or the convention public/videos/<slug>.mp4. `video: null` turns it off. */
export const videoOf = (p) => (p.video === null ? null : p.video ?? `/videos/${p.slug}.mp4`);
export const posterOf = (p) => p.poster ?? undefined;

export const hostOf = (url) => {
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return "";
  }
};

export const initialsOf = (title) =>
  title.replace(/[[\]]/g, "").split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join("");
