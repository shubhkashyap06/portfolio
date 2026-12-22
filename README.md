<div align="center">

<img src="docs/hero.jpg" alt="Home page: the title SOFTWARE ENGINEER over a faint wall of code, with a black and white photo of Shubh" width="100%">

# Shubh Kashyap

**AI engineer & full-stack developer · B.Tech CSE at SRM Kattankulathur**

My portfolio, built from scratch. You can read it, question it, or race me through it.

![React](https://img.shields.io/badge/React_19-1a1a1a?style=flat-square&logo=react)
![Vite](https://img.shields.io/badge/Vite-1a1a1a?style=flat-square&logo=vite)
![Canvas](https://img.shields.io/badge/HTML_Canvas-1a1a1a?style=flat-square&logo=html5)
![Vercel](https://img.shields.io/badge/Vercel-1a1a1a?style=flat-square&logo=vercel)

[LinkedIn](https://www.linkedin.com/in/shubhk340/) · [Email](mailto:kashyapshubh61@gmail.com) · [GitHub](https://github.com/shubhkashyap06)

</div>

## 🏁 Race me through my story

A four-lap race against me, written in plain canvas with no game engine. Each lap is one chapter, told in anime-style dialogue while we drive.

| Lap 1 · Where it started | Lap 2 · SRM & hackathons |
| :---: | :---: |
| <img src="docs/race-1.jpg" alt="Lap 1: a green hometown road in the morning"> | <img src="docs/race-2.jpg" alt="Lap 2: the SRM campus in the afternoon"> |
| **Lap 3 · EvoDoc** | **Lap 4 · Building now** |
| <img src="docs/race-3.jpg" alt="Lap 3: a startup city at night"> | <img src="docs/race-4.jpg" alt="Lap 4: a coast road at sunset"> |

## 🚀 Featured projects

| Project | What it does | Links |
| --- | --- | --- |
| **PanelKit** | A headless CMS for any website: click anything on your live site, edit, publish. In production at a school in Patna. | [Live](https://panelkit-one.vercel.app/) · [Code](https://github.com/shubhkashyap06/Panel-Kit) |
| **Killswitch** | Freezes a DeFi vault before an exploit can drain it. | [Code](https://github.com/shubhkashyap06/killswitch) |
| **TaskOrbit** | A Kanban workspace with realtime team updates, a calendar and weekly reviews. | [Live](https://task-orbit-one.vercel.app) · [Code](https://github.com/shubhkashyap06/TASK-ORBIT) |

<img src="docs/work.jpg" alt="Projects shown on a MacBook mockup, playing the PanelKit demo" width="100%">

## 💬 A chat that can't make things up

**Ask AI** answers questions about me using only what's on this site. There's no AI service, API key or server behind it: it's a small search engine (BM25) that runs in your browser, understands synonyms and fixes typos. If it doesn't know, it says so.

<img src="docs/ask-ai.jpg" alt="The Ask AI chat answering a misspelled question about hackathons" width="560">

## ✨ Small things worth noticing

- The photo flips once as you scroll and lands exactly in the About section
- The loading screen drops my surname and flies my first name into the menu bar
- Close the menu or the chat and every letter falls off the screen
- The project pages end in a runner game where you jump over `404`, `NaN` and merge conflicts
- Dark and light themes, tuned for phones, and it respects "reduce motion"

## 🛠 Run it locally

```bash
git clone https://github.com/shubhkashyap06/portfolio.git
cd portfolio
npm install
npm run dev      # http://localhost:5173
```

To deploy, import the repo on [Vercel](https://vercel.com/new). It needs no settings or environment variables.

<details>
<summary><b>Editing the content</b></summary>

<br>

| To change | Open |
| --- | --- |
| Text, projects, experience, links | `src/data/profile.js` |
| Extra chat answers | `src/data/knowledge.js` |
| The race's story and boards | `CHAPTERS`, `STOPS` and `LINES` in `public/journey/index.html` |
| Colours and fonts | top of `src/styles/global.css` |
| Footer scene text | `CONFIG` in `src/components/scene/shubh-footer.js` |
| Photo | `public/me.jpg` and `public/me.webp` |
| Résumé | add `public/resume.pdf`, then set `resume: "/resume.pdf"` in `profile.js` |
| Demo videos | see `public/videos/README.txt` |

</details>

<details>
<summary><b>Project structure</b></summary>

<br>

```
src/
├─ data/          profile.js (all content), knowledge.js (chat answers)
├─ pages/         Home, ProjectsPage, ProjectPage
├─ components/    Hero, Skills, MacScreen, Experience, Contact, AskAI, ErrorRunner…
├─ lib/           assistant.js + retrieve.js (chat), shatter.js (falling letters)
├─ hooks/         smooth scroll, theme, in-view, typewriter
└─ styles/        global.css
public/
├─ journey/       the race, one self-contained file
└─ videos/        project demos
```

</details>

<details>
<summary><b>Race controls</b></summary>

<br>

| | Laptop | Phone |
| --- | --- | --- |
| Steer | ← → or A D | hold ◀ ▶ |
| Accelerate | ↑ or W | automatic |
| Brake | ↓ or S | BRAKE |
| Skip a line | Enter | tap the speech box |
| Autopilot | C | Autopilot button |
| Exit | Esc | Back to portfolio |

</details>

---

<div align="center">

Open to internships, hackathon teams and open-source work. **[Say hello →](mailto:kashyapshubh61@gmail.com)**

</div>
