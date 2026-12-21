import { WORLD_URL } from "./world.js";
import { profile as p } from "../data/profile.js";
import { knowledge } from "../data/knowledge.js";
import { buildIndex, speller, tokens, wordsOf } from "./retrieve.js";

// ---------- The "Ask AI" chat ----------
// No AI service, key or server: everything runs in the visitor's browser.
//   1. direct answers for common questions (knownAnswer)
//   2. otherwise search knowledge.js and every passage on the site (retrieve.js)
//   3. still nothing? fix the spelling and try both again
// Replies can contain [label](url) links; the chat panel turns them into real links.
const list = (xs) => (xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs.at(-1)}`);
const norm = (t) => ` ${t.toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9+#.\s-]/g, " ").replace(/\s+/g, " ")} `;
const hasAny = (q, words) => words.some((w) => q.includes(` ${w} `) || (w.length > 4 && q.includes(w)));
const link = (url) => p.socials.find((x) => x.label === url)?.url;
const host = (u) => u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

const PROJECT_ALIASES = {
  killswitch: ["killswitch", "kill switch", "kill-switch", "defi", "web3 project", "smart contract", "solidity project", "blockchain project", "rug pull", "rugpull"],
  panelkit: ["panelkit", "panel kit", "panel-kit", "cms", "headless", "school website", "patna", "client"],
  taskorbit: ["taskorbit", "task orbit", "task-orbit", "kanban", "todo", "task manager", "productivity"],
};
const HACK_ALIASES = {
  "HackTrax 2.0": ["hacktrax", "hack trax", "alexa"],
  "Confluence 1.0": ["confluence", "organis", "organiz", "mentor"],
  "Heisen Hack 2025": ["heisen", "heisenhack", "acm", "gym", "mediapipe"],
  "Smart India Hackathon": ["sih", "smart india"],
};
const TECH = ["react", "typescript", "javascript", "node", "node.js", "express", "vite", "python", "flutter", "dart", "c++", "java", "solidity", "hardhat", "wagmi", "fastapi", "generative ai", "mediapipe", "opencv", "firebase", "firestore", "supabase", "postgresql", "postgres", "sqlite", "vercel", "tailwind", "zod", "git", "next.js", "nextjs", "docker", "aws", "mongodb", "django", "kubernetes", "rust", "golang", "swift", "kotlin", "angular", "vue", "redux", "graphql", "sql"];

function projectAnswer(x) {
  const hl = x.highlights?.map((h) => `${h.value} ${h.label}`).join("; ");
  const links = [x.live && `[live demo](${x.live})`, x.repo && `[source code](${x.repo})`, `[full story](/projects/${x.slug})`].filter(Boolean).join(" · ");
  return `**${x.title}** (${x.year}, ${x.status}): ${x.tagline} Built with ${list(x.stack.slice(0, 6))}.${hl ? ` Highlights: ${hl}.` : ""}\n${links}`;
}

// Whole-word match, so "Java" doesn't find "JavaScript"
const plain = (t) => norm(t.replace(/\.js\b/gi, ""));
const hasTech = (item, t) => plain(item).includes(plain(t));
function techAnswer(tech) {
  const t = { nextjs: "next.js", postgres: "PostgreSQL", golang: "Go", sql: "PostgreSQL" }[tech] ?? tech;
  const inProjects = p.projects.filter((x) => x.stack.some((s) => hasTech(s, t)));
  const group = p.skills.find((g) => g.items.some((i) => hasTech(i, t)));
  const name = group?.items.find((i) => hasTech(i, t)) ?? inProjects[0]?.stack.find((s) => hasTech(s, t));
  if (!name) {
    return `${t.charAt(0).toUpperCase() + t.slice(1)} isn't on ${p.firstName}'s list yet. His main tools are ${list(p.skills[0].items.slice(0, 6))}. Ask him directly at [${p.email}](mailto:${p.email}).`;
  }
  const used = inProjects.length ? ` He used it in ${list(inProjects.map((x) => `[${x.title}](/projects/${x.slug})`))}.` : "";
  const strong = group?.strong?.includes(name) ? " It's one of his strongest tools." : "";
  return `Yes, ${name}${group ? ` is part of his ${group.group} stack` : " is something he has worked with"}.${used}${strong}`;
}

// Everything the search can find: your own Q&As first, then every passage on the site
const faq = buildIndex(knowledge.flatMap((k) => k.ask.map((text) => ({ text, answer: k.answer }))));
const PASSAGES = [
  ...p.projects.flatMap((x) => x.story.map((st) => ({ text: `${x.title} ${st.heading} ${st.body}`, quote: st.body, project: x }))),
  ...p.journey.map((j) => ({ text: `${j.title} ${j.org} ${j.when} ${j.summary}`, quote: j.summary })),
  ...p.hackathons.map((h) => ({ text: `${h.name} ${h.org} ${h.detail}`, answer: `**${h.name}** (${h.when}): ${h.result}. ${h.detail}` })),
  ...p.assistantFacts.map((f) => ({ text: f, answer: `Shubh ${f.charAt(0).toLowerCase()}${f.slice(1)}` })),
];
const passages = buildIndex(PASSAGES);

function search(q) {
  const a = faq(q)[0];
  if (a?.cover >= 0.6) return a.answer;
  const b = passages(q)[0];
  if (!b || b.cover < 0.6) return null;
  return b.answer ?? quote(b, q);
}
function quote(b, q) {
  // long passage: keep the two sentences closest to the question (the site speaks in first person, so quote it)
  const parts = b.quote.split(/(?<=[.!?])\s+/).map((text, i) => ({ text, i }));
  const keep = parts.length > 2 ? buildIndex(parts)(q).slice(0, 2).sort((x, y) => x.i - y.i) : parts;
  return `In his words: “${(keep.length ? keep : parts.slice(0, 2)).map((x) => x.text).join(" ")}”${b.project ? ` [Read the ${b.project.title} story](/projects/${b.project.slug})` : ""}`;
}

const mail = `[${p.email}](mailto:${p.email})`;
const first = p.firstName;
const evodoc = () => p.experience.find((x) => /evodoc/i.test(x.org));
const say = {
  projects: () => `${first}'s projects:\n${p.projects.map((x) => `· [${x.title}](/projects/${x.slug}): ${x.tagline}`).join("\n")}\nSee them all on the [projects page](/projects).`,
  hackathons: () => `${first} has done ${p.hackathons.length} hackathons:\n${p.hackathons.map((h) => `· ${h.name} (${h.when}): ${h.result}`).join("\n")}\nBest finish: Top 4 at HackTrax 2.0.`,
  skills: () => p.skills.map((g) => `**${g.group}:** ${list(g.items)}`).join("\n"),
  education: () => `${first} is studying ${p.education.degree} at ${p.education.school}, Chennai (2025 – present), with a CGPA of ${p.education.cgpa}. He got in with ${p.education.entrance}.`,
  experience: () => p.experience.map((e) => `· ${e.when}: ${e.title}, ${e.org}`).join("\n"),
  about: () => `${p.name} is an AI engineer and full-stack developer studying CSE at SRM Kattankulathur, Chennai. He wrote his first line of code in 8th class, was co-founder and CTO of EvoDoc, and builds products people actually use, like [PanelKit](/projects/panelkit), now running at a school in Patna. He's ${p.status.toLowerCase()}.`,
};
const TOPICS = { projects: ["projects", "project"], hackathons: ["hackathons", "hackathon"], skills: ["skills", "tech stack"], education: ["education", "college", "degree"], experience: ["experience"] };

function projectReply(q, slug) {
  const x = p.projects.find((y) => y.slug === slug);
  const story = `[full story](/projects/${slug})`;
  if (/open.?source|\brepo|source code|github/.test(q) && x.repo) return `Yes, you can read ${x.title}'s code here: [${host(x.repo)}](${x.repo}).`;
  if (/\bstack\b|\btech|built with|made with|languages|frameworks/.test(q)) return `${x.title} is built with ${list(x.stack)}. More in the ${story}.`;
  // a specific question: is it answered in this project's story?
  const own = new Set(tokens([x.title, ...PROJECT_ALIASES[slug]].join(" ")));
  const rest = tokens(q).filter((t) => !own.has(t)).join(" ");
  const ready = rest && faq(q)[0];
  if (ready?.cover >= 0.6 && tokens(ready.text).some((t) => rest.split(" ").includes(t))) return ready.answer;
  const hit = rest && passages(rest).find((r) => r.project === x && r.cover >= 0.5);
  if (hit) return quote(hit, rest);
  if (/\b(how|why|problem|secur\w*|challenge\w*|detect\w*)\b/.test(q)) {
    const want = /\b(how|detect\w*)\b/.test(q) ? /built|how/i : /\b(why|problem)\b/.test(q) ? /problem|why/i : /detail|secur|safe/i;
    const part = x.story.find((st) => want.test(st.heading));
    if (part) return `In his words: “${part.body}” Read the ${story}.`;
  }
  return projectAnswer(x);
}

/** An answer when the question clearly matches a common one, otherwise null. */
function knownAnswer(question) {
  const q = norm(question);
  const words = q.trim().split(" ").length;
  const has = (...w) => hasAny(q, w);
  const li = link("LinkedIn"), gh = link("GitHub");

  if (/^\s*(hi|hello|hey|yo|hola|namaste|sup)\b/.test(q) && words <= 3)
    return `Hi! I can tell you about ${first}'s projects, hackathons, EvoDoc, skills or how to reach him. What would you like to know?`;
  if (words <= 4 && (has("thanks", "thank you", "thx", "great", "cool", "nice", "bye", "goodbye") || /^\s*(ok|okay|got it)\s*$/.test(q)))
    return `Happy to help! If you'd like to talk to ${first} himself: ${mail}.`;
  if (/\bwhat (can|do) (you|i) (do|ask|know|help)/.test(q)) return `Ask me about ${first}'s projects, hackathons, skills, EvoDoc, education, availability, or how to reach him.`;
  if (/\b(are you|who are you|what are you|chatgpt|gemini)\b/.test(q) && !has("shubh"))
    return `I'm the assistant on ${first}'s portfolio. I answer from what's on this site: his projects, hackathons, skills and how to reach him.`;

  // two topics in one question: answer both
  const named = Object.keys(TOPICS).filter((k) => has(...TOPICS[k]));
  if (named.length === 2 && q.includes(" and ")) return named.map((k) => say[k]()).join("\n\n");

  if (has("relocat", "relocate", "move to", "shift to", "willing to move")) return `${p.relocate ? `Yes, ${first} is open to relocating.` : `Ask ${first} about relocating.`} He's based in ${p.location} right now. Reach him at ${mail}.`;

  // links and contact
  if (has("linkedin", "linked in")) return `Here's ${first}'s LinkedIn: [${host(li)}](${li})`;
  if (has("resume", "cv")) return p.resume ? `Here's ${first}'s résumé: [download](${p.resume})` : `There's no résumé on the site yet. Email ${first} at ${mail} and he'll send one, or see his [LinkedIn](${li}).`;

  // a named project, hackathon or event
  for (const [slug, aliases] of Object.entries(PROJECT_ALIASES)) if (aliases.some((a) => q.includes(a))) return projectReply(q, slug);
  for (const [name, aliases] of Object.entries(HACK_ALIASES)) {
    const h = aliases.some((a) => q.includes(` ${a}`)) && p.hackathons.find((y) => y.name === name);
    if (h) return `**${h.name}** (${h.org}, ${h.when}, ${h.length}): ${h.result}. ${h.detail}`;
  }
  if (has("founderx", "founder x")) return `${first} ${p.assistantFacts[1].replace(/^A/, "a")}`;

  // EvoDoc
  if (has("evodoc", "evo doc", "startup", "start-up", "founder", "founders", "co-founder", "cofounder", "cto", "bionest", "incubat", "healthtech")) {
    if (/\bwho\b/.test(q) && has("co-founder", "cofounder", "co-founders", "founders", "founder")) return `${first} was co-founder and CTO of EvoDoc. The site doesn't name the other founders, so ask him at ${mail}.`;
    if (has("leave", "left", "quit", "still", "why")) return `${first} is no longer at EvoDoc: he was co-founder and CTO from ${evodoc()?.when} and has since moved on. He calls it the experience he learned the most from. For the details, ask him at ${mail}.`;
    return `${first} was co-founder and CTO of EvoDoc (${evodoc()?.when}), a healthtech startup aimed at better healthcare delivery in India. He built its complete backend and pipeline, and it was pre-incubated at BRC – SRM BioNEST. He has since moved on, and counts it as the experience he learned the most from.`;
  }

  // a named technology
  const tech = TECH.find((t) => t !== "aws" && new RegExp(`(^|\\s)${t.replace(/[.+]/g, "\\$&")}(?=[\\s.]|$)`).test(q));
  if (tech) return techAnswer(tech === "node" ? "Node.js" : tech);
  if (/ (in|know|knows|use|uses|with) go[ .]/.test(q)) return techAnswer("golang");
  if (/ ai[ .]/.test(q) && has("know", "knows", "good", "experience", "skill", "skills", "work", "used", "worked")) return `${techAnswer("generative ai")} He also uses MediaPipe and OpenCV for vision, and completed a Gen AI internship with an O grade.`;
  if (has("frontend", "front-end", "front end", "backend", "back-end", "back end", "fullstack", "full-stack", "full stack"))
    return `Both: ${first} is a full-stack developer. On the front end he works with React and TypeScript; on the back end with Node.js, Express, Python and Firebase. He built EvoDoc's complete backend and pipeline.`;

  if (has("github", "git hub", "repos", "repositories", "source code")) return `${first}'s GitHub: [${host(gh)}](${gh}). Each project also links its own repo.`;
  if (has("socials", "social", "links", "profiles", "handles", "instagram", "twitter"))
    return `You can find ${first} here:\n· LinkedIn: [${host(li)}](${li})\n· GitHub: [${host(gh)}](${gh})\n· Email: ${mail}`;
  if (has("email", "mail", "contact", "reach", "phone", "call", "message", "talk to", "get in touch", "connect"))
    return `Email is best: ${mail}. He's also on [LinkedIn](${li}) and [GitHub](${gh}), or use the form in "Let's talk" at the bottom of the home page.`;

  // internship he did
  if (has("internship", "aws", "gen ai", "genai", "certif", "certificate", "course", "eduskills", "aicte") && !has("looking", "open to", "available", "hire", "hiring", "ke liye", "want", "offer"))
    return `${first} c${p.assistantFacts[0].slice(1)}`;

  // why him / achievements
  if (has("achievement", "achievements", "proud", "accomplish"))
    return `${first}'s highlights:\n· [PanelKit](/projects/panelkit) runs in production at a school in Patna\n· Top 4 at HackTrax 2.0 and Top 20 of 600 at Heisen Hack\n· Built EvoDoc's complete backend and pipeline as CTO\n· ${p.education.entrance}`;
  if (has("why", "strength", "strengths", "good at", "best at", "stand out", "special", "unique", "different", "fit", "worth") && !/\bwhy did\b/.test(q))
    return `A few reasons:\n· He ships real products: [PanelKit](/projects/panelkit) runs in production for a school in Patna.\n· He built the complete backend and pipeline as CTO of EvoDoc.\n· Security-minded: tenant isolation in PanelKit, an AI threat engine in [Killswitch](/projects/killswitch).\n· Hackathon proven: Top 4 at HackTrax 2.0, Top 20 of 600 at Heisen Hack.`;
  if (has("available", "availability", "hire", "hiring", "open to", "looking", "job", "jobs", "role", "roles", "opportunit", "freelance", "join", "internships", "internship", "intern"))
    return `Yes: ${first} is ${p.status.toLowerCase()}. Reach him at ${mail} or on [LinkedIn](${li}).`;

  if (has("cgpa", "gpa", "marks", "grades", "grade", "percentage", "academics", "topper")) return `${first}'s CGPA is **${p.education.cgpa}** in B.Tech CSE at SRM Kattankulathur. He also got in with ${p.education.entrance}, and finished his Gen AI internship with an O (Outstanding) grade.`;
  if (has("rank", "srmjee", "srmjeee", "entrance")) return `${first} got into SRM with **${p.education.entrance}**.`;
  if (has("experience", "timeline", "career", "background")) return say.experience();
  if (has("best project", "favourite project", "favorite project") || (/\b(best|biggest|favou?rite|top|strongest)\b/.test(q) && has("project")))
    return `The furthest along is PanelKit, already in production.\n${projectAnswer(p.projects.find((x) => x.slug === "panelkit"))}`;
  if (has("hackathon", "hackathons", "hack", "competition", "competitions", "won", "win", "award", "awards")) return say.hackathons();
  if (has("skill", "skills", "stack", "tech", "technologies", "languages", "language", "tools", "frameworks")) return say.skills();
  if (has("start coding", "started coding", "begin", "began", "journey", "story", "jee", "8th", "how long"))
    return `${first} wrote his first line of code in ${p.startedCoding.when}, prepared for JEE, joined SRM, went straight into hackathons, co-founded EvoDoc and is now building in the open. He tells the whole story while you race him: [World of ${first}](${WORLD_URL}).`;
  if (has("world", "3d", "ride", "game", "race", "racing", "car"))
    return `The [World of ${first}](${WORLD_URL}) is a car race against ${first}: four laps, one chapter of his story per lap, told in anime-style dialogue while the scenery changes from his hometown to SRM, a startup city at night and a coast road.`;
  if (has("study", "studies", "studying", "college", "university", "degree", "srm", "srmist", "student", "education", "btech", "b.tech", "cse", "year", "semester")) return say.education();
  if (has("now", "currently", "these days")) return `Right now ${first} is studying ${p.education.degree} at SRM Kattankulathur and building his own projects. He's ${p.status.toLowerCase()}.`;
  if (has("projects", "project", "portfolio")) return say.projects();
  if (/\b(he|shubh) (in|from) (chennai|india)\b/.test(q) || has("where", "location", "based", "live", "lives", "city", "remote", "relocat")) return `${first} is based in ${p.location}. ${p.relocate ? "He's open to relocating. " : ""}Reach him at ${mail}.`;
  if (has("age", "old", "birthday", "born", "salary", "married", "girlfriend")) return `That's not something I have. For anything personal, ask ${first} directly at ${mail}.`;
  if (/\b(who|about|introduce|summari[sz]e|summary|describe)\b/.test(q) && (has("shubh", "him", "he", "yourself", "summary") || words <= 3)) return say.about();
  return null;
}

// "tell me more about it": point back at whatever was discussed last
const isFollowUp = (q) => /\b(it|its|that|this|more|they|them)\b/.test(q);
function withContext(history) {
  const users = history.filter((m) => m.role === "user");
  const q = users.at(-1)?.content ?? "";
  if (!isFollowUp(norm(q))) return q;
  const names = [...Object.entries(PROJECT_ALIASES).map(([slug, a]) => [slug, a]), ["evodoc", ["evodoc"]], ...Object.values(HACK_ALIASES).map((a) => [a[0], a])];
  const find = (t) => names.find(([, a]) => a.some((w) => norm(t).includes(w)))?.[0];
  if (find(q)) return q;
  for (const m of users.slice(0, -1).reverse()) { const n = find(m.content); if (n) return `${q} ${n}`; }
  return q;
}

const KEYWORDS = "projects project hackathon hackathons internship internships available linkedin github email contact resume education college university experience skills languages frameworks portfolio startup founder achievements strengths location freelance hiring opportunities journey story study studying student".split(" ");
const fixSpelling = speller(new Set([
  ...KEYWORDS, ...TECH, ...Object.values(PROJECT_ALIASES).flat(), ...Object.values(HACK_ALIASES).flat(), "evodoc",
  ...knowledge.flatMap((k) => k.ask.flatMap(wordsOf)), ...PASSAGES.flatMap((x) => wordsOf(x.text)),
]));

// last resort for vague ones like "what has he built?"
const broadAnswer = (q) => (hasAny(norm(q), ["built", "build", "work", "made", "make", "shipped", "demo"]) && !tokens(q).length ? say.projects() : null);

const find = (q) => {
  // a close match to one of your own Q&As beats the general rules
  const own = faq(q)[0];
  return own?.cover >= 0.95 && tokens(q).length > 1 ? own.answer : knownAnswer(q) ?? search(q) ?? broadAnswer(q);
};

/** history: [{ role, content }], ending with the visitor's question */
export function getReply(history) {
  const q = withContext(history);
  return find(q) ?? find(fixSpelling(q)) ?? `I don't have that one. Try asking about ${first}'s projects, hackathons, EvoDoc or skills, or ask him directly at ${mail}.`;
}
