# Shubh Kashyap — portfolio

My portfolio: a React + Vite site with a 3D ride through my story built in.

- **Hero** with my profile rendered as code, a cursor spotlight and a typewriter
- **Changelog**: my journey as versioned releases, drawn as you scroll (a vertical rail on phones)
- **The ride**: a WebGL mountain road where the height follows the story — 8th class → JEE → SRM → hackathons → EvoDoc → next station. It plays inside the page on laptops and tablets, opens full screen on phones, and pauses when you scroll away.
- **Hackathons**: HackTrax 2.0 (Top 4), Heisen Hack 2025 (Top 20 of 600), Smart India Hackathon internal round, and Confluence 1.0, which I co-organised
- **Selected work**: Killswitch, PanelKit and TaskOrbit on a MacBook mockup, each with its own page at `/projects/<slug>`, plus smaller builds
- **Toolbox**, **contact form** (prepares an email), an **Ask AI** assistant, light/dark mode, and an animated footer scene
- **Ask your AI how I'd fit**, just above the footer on every page: a visitor types their company and role, and one click sends an honest question about me to ChatGPT (pre-filled) or Gemini (copied to the clipboard, because Gemini's web app has no pre-fill link). The question is built from `profile.js`.

No 3D library: the ride is plain WebGL in one file, and its code only loads when someone starts it.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
```

## Edit the content

| What | Where |
| --- | --- |
| Everything on the site and everything the AI knows | `src/data/profile.js` |
| The 3D ride's text, hackathon boards and links | `CONFIG` and `STATIONS` near the top of the script in `public/journey/index.html` |
| Colours and fonts | tokens at the top of `src/styles/global.css` |
| Footer scene copy | `CONFIG` in `src/components/scene/shubh-footer.js` |

Optional extras in `profile.js`:

- **Photo**: put `me.jpg` (portrait, about 4:5) in `public/` and set `photo: "/me.jpg"`. Until then a monogram shows.
- **Résumé**: put `resume.pdf` in `public/` and set `resume: "/resume.pdf"`. The Résumé link appears on its own. In the ride, set `links.resume` too.
- **Demo videos**: see `public/videos/README.txt`. Or set `youtube: "VIDEO_ID"` on a project.
- **Live link**: set `live` on a project. Without one, its buttons point to the GitHub repo.

## Deploy on Vercel (free)

1. Import this repo at vercel.com → **Add New Project**. Vercel detects Vite on its own.
2. Deploy. Add a custom domain under **Settings → Domains** if you like.

`vercel.json` sends every route to the React app except `/api/*` and `/journey/*`, so deep links like `/projects/killswitch` work and the ride is served as its own page at `/journey/index.html`.

### Turn on the real AI assistant (optional)

Without this, the chat answers from `profile.js` with built-in replies.

1. Get an API key at console.anthropic.com.
2. In Vercel → **Settings → Environment Variables**, add `ANTHROPIC_API_KEY`. Optionally set `ANTHROPIC_MODEL`.
3. Redeploy. The key stays on the server (`api/chat.js`) and never reaches the browser.

Use `vercel dev` instead of `npm run dev` to try the real AI locally.

## What's where

| File | What it does |
| --- | --- |
| `src/data/profile.js` | All the content |
| `src/pages/Home.jsx` | Section order on the home page |
| `src/components/Hero.jsx` | Headline, code backdrop, typewriter, photo card |
| `src/components/Journey.jsx` | Changelog timeline |
| `src/components/Ride.jsx` | Embeds the 3D ride, pauses it off-screen |
| `src/components/Hackathons.jsx` | Hackathon stats and cards |
| `src/components/MacScreen.jsx` | MacBook mockup with a dock of projects |
| `src/components/MoreBuilds.jsx` | List of smaller projects |
| `src/pages/ProjectPage.jsx`, `ProjectsPage.jsx` | Project pages |
| `src/components/AskAI.jsx`, `src/lib/assistant.js`, `api/chat.js` | The AI assistant |
| `src/components/FitCheck.jsx` | "Ask your AI how I'd fit" (ChatGPT and Gemini buttons) |
| `public/journey/index.html` | The 3D ride (one self-contained file) |
| `src/hooks/index.js` | Smooth scroll (Lenis), in-view, scroll progress, theme, clock, typewriter |

Motion respects the visitor's "reduce motion" setting. On touch screens the hover-only effects are switched off, so phones only run what they need.

## Ride controls

- Laptop: → or D for gas, ← or A to brake, R to restart
- Phone: GAS and BRAKE pedals on screen
- "Start the ride" runs autopilot through the whole story in about two minutes
- "Quality: High / Light" toggles a lighter mode. Phones start in Light, and laptops drop to Light if the frame rate is low.
