# Shubh Kashyap — portfolio

My portfolio: a React + Vite site, kept short on purpose, with a race through my story.

- **Intro**: a big `< FULL-STACK DEVELOPER />` title over faint code. As you scroll, the title rises away and my photo flips edge-on and lands in the **About** layout ("Hi, I'm Shubh."). On phones the same content is shown without the pinned scroll.
- **Tech Stack**: three staggered columns of chips; the strongest tools are highlighted
- **Selected work**: Killswitch, PanelKit and TaskOrbit on a MacBook mockup (PanelKit with its demo video), each with its own page at `/projects/<slug>`
- **Experience**: a wavy timeline that draws itself (EvoDoc, HackTrax 2.0, the Gen AI internship, Confluence 1.0, SRM), with all hackathon results underneath
- **Let's talk**: email with a copy button, socials, and a form that prepares an email
- **Ask your AI how I'd fit**: one click sends an honest question about me to ChatGPT or Claude
- **World of Shubh** (`/journey/index.html`): race me over four laps while I tell my story in anime-style dialogue, one chapter per lap: where it started, SRM and hackathons, EvoDoc, and what I'm building now. The scenery changes every lap (hometown, SRM campus, startup city at night, coast road at sunset). It's its own page, linked from the menu, the About block and the footer.
- A side menu, light/dark mode (charcoal by default), an **Ask AI** assistant and an animated footer scene

No game library: the race is plain canvas in one file, and its code only loads when someone opens it.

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
| The race's story lines, roadside boards and links | `CONFIG`, `CHAPTERS`, `STOPS` and `LINES` at the top of the script in `public/journey/index.html` |
| Colours and fonts | tokens at the top of `src/styles/global.css` |
| Footer scene copy | `CONFIG` in `src/components/scene/shubh-footer.js` |

Optional extras in `profile.js`:

- **Photo**: `public/me.jpg` and `public/me.webp` (square, black and white). Replace both to change it.
- **Résumé**: put `resume.pdf` in `public/` and set `resume: "/resume.pdf"`. The Résumé link appears on its own.
- **Demo videos**: see `public/videos/README.txt`. Or set `youtube: "VIDEO_ID"` on a project.
- **Live link**: set `live` on a project. Without one, its buttons point to the GitHub repo.

## Deploy on Vercel (free)

1. Import this repo at vercel.com → **Add New Project**. Vercel detects Vite on its own.
2. Deploy. Add a custom domain under **Settings → Domains** if you like.

`vercel.json` sends every route to the React app except `/api/*` and `/journey/*`, so deep links like `/projects/killswitch` work and the race is served as its own page at `/journey/index.html`.

### Turn on the real AI assistant (optional)

Without this, the chat answers from `profile.js` with built-in replies.

1. Get an API key at console.anthropic.com.
2. In Vercel → **Settings → Environment Variables**, add `ANTHROPIC_API_KEY`. Optionally set `ANTHROPIC_MODEL`.
3. Redeploy. The key stays on the server (`api/chat.js`) and never reaches the browser.

How it stays fast: questions the site already covers (projects, skills, hackathons, contact) are answered in the browser with no network call. Anything else streams from Claude word by word, with the facts cached on the API side. No key, an error or a slow reply falls back to the on-site answers.

Use `vercel dev` instead of `npm run dev` to try the real AI locally.

## What's where

| File | What it does |
| --- | --- |
| `src/data/profile.js` | All the content |
| `src/pages/Home.jsx` | Section order on the home page |
| `src/components/Hero.jsx` | Intro title and the scroll scene where the photo flips into About |
| `src/components/Skills.jsx` | Tech Stack columns |
| `src/components/Experience.jsx` | Wavy experience timeline and hackathon results |
| `src/components/Contact.jsx` | "Let's talk." |
| `src/components/Nav.jsx` | Top pill and side menu |
| `src/components/MacScreen.jsx` | MacBook mockup with a dock of projects |
| `src/pages/ProjectPage.jsx`, `ProjectsPage.jsx` | Project pages |
| `src/components/AskAI.jsx`, `src/lib/assistant.js`, `api/chat.js` | The AI assistant |
| `src/components/FitCheck.jsx` | "Ask your AI how I'd fit" (ChatGPT and Claude buttons) |
| `public/journey/index.html` | The race (one self-contained file) |
| `src/hooks/index.js` | Smooth scroll (Lenis), in-view, scroll progress, theme, clock, typewriter |

Motion respects the visitor's "reduce motion" setting. On touch screens the hover-only effects are switched off, so phones only run what they need.

## Race controls

- Laptop: ↑ or W to accelerate, ↓ or S to brake, ← → or A D to steer, Enter skips a line of dialogue, C toggles autopilot, Esc goes back to the portfolio
- Phone: hold ◀ ▶ to steer (the car accelerates by itself), BRAKE to slow down, tap the speech box to skip a line
- "Autopilot" drives the whole race; steer at any time to take over
- Shubh's car stays with you at any speed, so the story never runs ahead of you. Crashing slows you down but never counts as a lap.
