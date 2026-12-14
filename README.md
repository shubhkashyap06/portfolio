# Portfolio — React + Vite

A portfolio site for an engineer and founder: smooth scrolling, a page-load intro, a floating nav, a self-drawing changelog timeline, a cursor-following project preview, and an "Ask AI" assistant that answers questions about you.

## 1. Run it

```bash
npm install
npm run dev
```

Open http://localhost:5173.

## 2. Make it yours (10 minutes)

Everything about you is in **one file: `src/data/profile.js`**. The page and the AI assistant both read from it.

- Replace every `[bracketed]` placeholder, plus your name, email, initials and links.
- Put your photo at `public/me.jpg` (portrait, about 4:5). It shows in black and white and turns to colour on hover.
- Put your résumé at `public/resume.pdf`.
- Change `startedCoding.year` to the year you were in 8th class.
- Update the `<title>` and description in `index.html`, and the letters in `public/favicon.svg`.

Colours and fonts are the tokens at the top of `src/styles/global.css`.

## Projects, demo videos and stories

Each project in `profile.js` gets:
- a dock icon on the Mac screen on the home page,
- its own page at `/projects/<slug>` with a video player, live link, source link, key facts, highlights and the story,
- a card on `/projects`.

To add a demo video, drop an `.mp4` into `public/videos/` named after the slug (for example `public/videos/evodoc-platform.mp4`). It plays muted on the Mac screen and with full controls on the project page. Until then a generated preview is shown. For YouTube instead, add `youtube: "VIDEO_ID"` to the project. Record at 16:10 (1280×800 or 1920×1200) so it fills the Mac frame.

## 3. Deploy (free) on Vercel

1. Push this folder to a GitHub repo.
2. Go to vercel.com → **Add New Project** → import the repo. Vercel detects Vite on its own.
3. Deploy. Add your custom domain under **Settings → Domains**.

## 4. Turn on the real AI assistant (optional)

Without this, the chat still works: it answers from `profile.js` with built-in replies.

To make it a real AI:

1. Get an API key at console.anthropic.com.
2. In Vercel → your project → **Settings → Environment Variables**, add `ANTHROPIC_API_KEY`.
3. Redeploy.

The key stays on the server (`api/chat.js`) and is never sent to the browser. The assistant only answers from your profile and won't make things up. Text in `[brackets]` counts as unknown. To change the model, set `ANTHROPIC_MODEL`.

Use `vercel dev` instead of `npm run dev` if you want to test the real AI locally.

## What's where

| File | What it does |
| --- | --- |
| `src/data/profile.js` | All your content |
| `src/components/Preloader.jsx` | 0→100 counter and curtain intro (once per visit) |
| `src/components/Nav.jsx` | Floating pill nav, expanding menu, dark mode toggle |
| `src/components/Hero.jsx` | Giant headline, your profile as code with a cursor spotlight, typewriter |
| `src/components/Journey.jsx` | Changelog timeline: a wave that draws as you scroll (a vertical rail on mobile) |
| `src/components/MacScreen.jsx` | MacBook mockup with a dock of your projects (home page) |
| `src/components/VideoPlayer.jsx` | Custom demo player: speed, mute, fullscreen, keyboard shortcuts |
| `src/pages/ProjectPage.jsx` | One page per project: demo, links, facts, story |
| `src/pages/ProjectsPage.jsx` | All projects |
| `src/lib/router.jsx` | Tiny router for the pages (`vercel.json` makes deep links work) |
| `src/components/Skills.jsx` | Marquee and skill groups |
| `src/components/Contact.jsx` | Form that prepares an email |
| `src/components/Footer.jsx` | Footer links plus the animated scene |
| `src/components/scene/shubh-footer.js` | Shubh's footer scene (web component). Name/time come from `profile.js`; copy lines live in its `CONFIG` |
| `src/components/AskAI.jsx` | The chat widget |
| `api/chat.js` | Serverless function that talks to Claude |
| `src/hooks/index.js` | Smooth scroll (Lenis), in-view, scroll progress, theme, clock, typewriter |

Motion respects the visitor's "reduce motion" setting.
