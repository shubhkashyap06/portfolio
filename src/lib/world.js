// "World of Shubh": a race through Shubh's story, a separate static page (public/journey/index.html).
// It's its own page so the game code never loads unless someone opens it.
export const WORLD_URL = `${import.meta.env?.BASE_URL ?? "/"}journey/index.html`; // "?." because the AI server function imports this too, outside Vite
