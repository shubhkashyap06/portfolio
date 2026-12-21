// =====================================================================
//  EVERYTHING ABOUT YOU LIVES HERE.
//  The whole site AND the AI assistant read from this one file.
//  (The 3D ride at public/journey/index.html has its own CONFIG block.)
// =====================================================================

export const profile = {
  name: "Shubh Kashyap",
  firstName: "Shubh",
  initials: "SK",
  role: "Student developer & co-founder",
  location: "Chennai, India",
  timezone: "Asia/Kolkata",
  status: "Open to internships, hackathon teams and open-source work",
  email: "kashyapshubh61@gmail.com",
  resume: null, // put resume.pdf in /public and set this to "/resume.pdf" to show a Résumé link
  photo: "/me.jpg", // square, black and white works best (a monogram shows if it's missing)

  socials: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/shubhk340/" },
    { label: "GitHub", url: "https://github.com/shubhkashyap06" },
  ],

  startedCoding: { when: "8th class" },
  education: { degree: "B.Tech, Computer Science and Engineering", school: "SRM Institute of Science and Technology, Kattankulathur" },

  // The big first screen: title in two lines, wrapped in < ... />, plus the two corner tags
  heroTitle: ["SOFTWARE", "ENGINEER"],
  heroTag: "AI & FULL-STACK DEVELOPMENT", // typed out inside {{ /… }}

  // The About block your photo flips into. Words in **double stars** are highlighted.
  about: {
    greeting: "Hi, I’m Shubh.",
    sub: "AI Engineer & Full‑Stack Developer.", // ‑ = non-breaking hyphen
    bio: "I build **full-stack products people actually use**, from a **headless CMS** running at a school in Patna to **AI-driven security** for DeFi vaults.",
    currently: { label: "Currently at", lines: ["SRM Institute of Science and Technology", "B.Tech, Computer Science and Engineering", "Chennai, India"] },
  },

  intro:
    "I wrote my first line of code in 8th class. Now I study CSE at SRM Kattankulathur, co-founded EvoDoc (pre-incubated at SRM BioNEST), and spend my weekends at hackathons. I like turning everyday problems into apps people actually use.",

  // Oldest first. status: "shipped" | "deprecated" | "current"
  journey: [
    {
      version: "v0.1",
      when: "8th class",
      title: "Hello, world",
      org: "Self-taught",
      status: "shipped",
      summary: "Wrote my first lines of code and never really stopped. Then came the long climb of JEE preparation.",
    },
    {
      version: "v1.0",
      when: "2025",
      title: "B.Tech CSE",
      org: "SRMIST, Kattankulathur",
      status: "shipped",
      summary: "New campus, faster pace. Straight into hackathons: Smart India Hackathon (internal round), then Top 20 of 600 at Heisen Hack.",
    },
    {
      version: "v1.5",
      when: "Dec 2025",
      title: "Organiser & mentor",
      org: "Confluence 1.0",
      status: "shipped",
      summary: "Turned a conversation about first-years lacking a level playing field into a 36-hour online hackathon. 100+ teams took part.",
    },
    {
      version: "v2.0",
      when: "Mar – Dec 2026",
      title: "Co-founder & CTO",
      org: "EvoDoc",
      status: "deprecated",
      summary: "Healthtech aimed at better healthcare delivery in India, pre-incubated at BRC – SRM BioNEST. I built its complete backend and pipeline, then moved on: the steepest drop so far, and the one I learned the most from.",
    },
    {
      version: "v3.0",
      when: "Now",
      title: "Building in the open",
      org: "Pit stop",
      status: "current",
      summary: "Finished the 10-week AICTE–EduSkills Gen AI internship (AWS Academy), placed Top 4 at HackTrax 2.0, and shipped Killswitch and PanelKit. Looking for a team to build with next.",
    },
  ],

  // The wavy "Experience." timeline on the home page, newest first (5 fits best)
  experience: [
    { when: "2025 – present", tag: "Current", title: "B.Tech CSE", org: "SRMIST, Kattankulathur", note: "Studying, shipping and hackathon-hopping." },
    { when: "Mar – Dec 2026", tag: "Startup", title: "Co-founder & CTO", org: "EvoDoc", note: "Built the complete backend and pipeline. Pre-incubated at SRM BioNEST." },
    { when: "Mar 2026", tag: "Top 4", title: "HackTrax 2.0", org: "Alexa Developers SRM", note: "Rank 4 out of hundreds of teams." },
    { when: "Jan – Mar 2026", tag: "Grade O", title: "Gen AI Virtual Intern", org: "AICTE–EduSkills · AWS Academy", note: "10-week internship, graded Outstanding." },
    { when: "Dec 2025", tag: "Organiser", title: "Confluence 1.0", org: "36-hour online hackathon", note: "Co-organised and mentored 100+ teams." },
  ],

  // Hackathons, newest first. kind: "win" (podium/top finish) | "event" (took part) | "host" (organised)
  hackathons: [
    {
      name: "HackTrax 2.0",
      org: "Alexa Developers SRM",
      when: "Mar 2026",
      length: "2 days",
      result: "Top 4",
      kind: "win",
      detail: "Rank 4 out of hundreds of teams in a two-day hackathon at SRM.",
    },
    {
      name: "Confluence 1.0",
      org: "THE HELPER · Unstop · React Kolkata",
      when: "Dec 2025",
      length: "36 hours, online",
      result: "Organiser",
      kind: "host",
      detail: "Co-organised and mentored a hackathon where learning matters more than winning. 100+ teams.",
    },
    {
      name: "Heisen Hack 2025",
      org: "SRM ACM SIGKDD",
      when: "Oct 2025",
      length: "36 hours",
      result: "Top 20 of 600",
      kind: "win",
      detail: "Team AltMind, Health Hackers track: an AI gym instructor that corrects posture for home workouts, built with MediaPipe and OpenCV.",
    },
    {
      name: "Smart India Hackathon",
      org: "Internal round · DEI, SRMIST",
      when: "Sep 2025",
      length: "3 days",
      result: "Participant",
      kind: "event",
      detail: "The institute round of the Ministry of Education's national hackathon.",
    },
  ],

  // The four numbers above the hackathon cards
  hackathonStats: [
    { value: "4", label: "hackathons so far" },
    { value: "Top 4", label: "best finish, HackTrax 2.0" },
    { value: "600", label: "teams in the biggest field" },
    { value: "100+", label: "teams at the one I ran" },
  ],

  // Each project gets its own page at /projects/<slug>.
  // Demo video: drop an .mp4 at public/videos/<slug>.mp4 and set video: "/videos/<slug>.mp4".
  // Prefer YouTube? Set youtube: "VIDEO_ID". No video? A generated preview is shown.
  projects: [
    {
      slug: "killswitch",
      title: "Killswitch",
      role: "Full-stack & smart contracts",
      status: "Working prototype",
      year: "2026",
      tagline: "AI-driven threat interception that freezes a DeFi vault before an exploit can drain it.",
      stack: ["Solidity", "Hardhat", "Node.js", "Python", "FastAPI", "React", "wagmi", "TypeScript"],
      color: "#ff5a4e",
      live: null,
      repo: "https://github.com/shubhkashyap06/killswitch",
      highlights: [
        { value: "~1.2 s", label: "to freeze a sliced rug-pull drain" },
        { value: "400 ms", label: "mempool polling interval" },
        { value: "3", label: "exploit simulations that ship with it" },
      ],
      story: [
        { heading: "The problem", body: "Rug-pulls, flash-loan attacks and zero-days drain DeFi liquidity in seconds, long before a human can react. Attackers also slice withdrawals to slip under simple per-transaction limits." },
        { heading: "What I built", body: "Three layers. A Solidity LiquidityVault caps any single withdrawal at 30% of TVL and has a guardian-only freeze(). A Node.js and Python monitoring engine polls the mempool every 400 ms, scores transaction cadence and volume with LLM-backed heuristics, and signs a freeze() as the guardian once the threat score passes 80. A React, Vite and wagmi command center shows live TVL, the threat meter and admin overrides through MetaMask." },
        { heading: "Proving it", body: "It ships with three attack scripts: a two-phase rug-pull, a sybil burner-wallet drain and a slow multi-block micro-drain. In the rug-pull, the 80% grab is blocked by the EVM outright, and the 29.9% slices that dodge the cap are caught and frozen in about 1.2 seconds." },
      ],
    },
    {
      slug: "panelkit",
      title: "PanelKit",
      role: "Solo builder",
      status: "In production",
      year: "2026",
      tagline: "A multi-tenant headless CMS for any website. Click anything on your live site to edit it, press Publish, and it updates in seconds. No redeploys.",
      stack: ["React", "TypeScript", "Express", "Firebase", "Vercel", "zod"],
      color: "#7c7cff",
      live: "https://panelkit-one.vercel.app/",
      repo: "https://github.com/shubhkashyap06/Panel-Kit",
      video: "/videos/panelkit.mp4",
      preview: "/videos/panelkit-preview.mp4",
      poster: "/videos/panelkit.jpg",
      highlights: [
        { value: "1st client", label: "a school in Patna, live in production" },
        { value: "~9 KB", label: "embed script: one tag, any website" },
        { value: "5 min", label: "to set up your own on free tiers" },
      ],
      story: [
        { heading: "The problem", body: "Every text change on a client's website meant me opening the code, editing and redeploying. Again and again. Plain HTML, WordPress, Webflow, React or Next.js, the site owner still had to wait for a developer." },
        { heading: "What I built", body: "Click anything on your live site to edit it. Save drafts, press Publish, and the real site updates without a redeploy. Every publish is versioned, so any one can be restored in a click. There's a media library with direct-to-storage uploads, team invites with owner and editor roles, and an activity log." },
        { heading: "Under the hood", body: "A React + Vite + TypeScript dashboard and an Express + TypeScript REST API on Vercel, with Firebase Auth and Firestore. Sites connect through a dependency-free ~9 KB embed script, a typed JS SDK with React hooks, or a Python client (panelkit-cms), and npx create-panelkit sets it all up." },
        { heading: "Built to be safe", body: "Tenant isolation on every route, server-side token verification, zod validation on every input, sanitized rich text, a strict CSP, rate limiting and signed uploads. The security rules are tested against the Firebase emulators." },
        { heading: "In production", body: "My first client, a school in Patna, now has its staff update their own website. Anyone can run their own copy: the free Firebase and Vercel tiers are enough to start." },
      ],
    },
    {
      slug: "taskorbit",
      title: "TaskOrbit",
      role: "Solo builder",
      status: "Live",
      year: "2026",
      tagline: "A collaborative Kanban workspace with realtime team updates, a calendar and weekly productivity reviews.",
      stack: ["React", "Vite", "Supabase", "dnd-kit", "FullCalendar", "Recharts"],
      color: "#2fd38a",
      live: "https://task-orbit-one.vercel.app",
      repo: "https://github.com/shubhkashyap06/TASK-ORBIT",
      highlights: [
        { value: "Realtime", label: "task sync across teammates" },
        { value: "3", label: "views: board, calendar, analytics" },
        { value: "Mobile", label: "first, with swipe gestures" },
      ],
      story: [
        { heading: "The problem", body: "Personal to-do apps and team boards live in different places, and neither tells you how your week actually went." },
        { heading: "What I built", body: "Personal and team Kanban boards with drag and drop, invite codes, assignees and Focus Mode; a calendar where dragging a task changes its due date; and weekly and monthly reviews with charts. Supabase handles auth, Postgres and realtime updates." },
        { heading: "The details", body: "Completed tasks archive themselves after two days (configurable). On phones you get swipeable columns, swipe-to-move and a floating add button. The landing page has characters whose eyes follow your cursor, or your finger." },
      ],
    },
  ],

  // Smaller builds, shown as a list under the featured work
  moreProjects: [
    { title: "Splitsa", note: "Offline-first expense splitting with insights", stack: "Flutter · Dart", url: "https://github.com/shubhkashyap06/Splitsa" },
    { title: "ispeak.in", note: "Mental-health platform, built with EvoDev-WWorks", stack: "HTML · CSS · JS", url: "https://ispeakin.vercel.app" },
    { title: "GeoAttend", note: "Geofenced attendance with a C++ OOP REST backend", stack: "C++ · Crow · SQLite", url: "https://geoattend-theta.vercel.app" },
    { title: "Smart Student Hub", note: "Verified student portfolios with faculty approval", stack: "TypeScript · React", url: "https://studenthub-tau.vercel.app" },
  ],

  // "Tech Stack": three columns of chips. Chips listed in `strong` are highlighted.
  skills: [
    {
      group: "Languages & Frameworks",
      sub: "Typed front ends, APIs and apps",
      items: ["TypeScript", "JavaScript", "React", "Node.js", "Express", "Vite", "Python", "Flutter", "Dart", "C++", "Java"],
      strong: ["TypeScript", "React", "Node.js"],
    },
    {
      group: "Web3, AI & Vision",
      sub: "Smart contracts, LLM heuristics, computer vision",
      items: ["Solidity", "Hardhat", "wagmi", "FastAPI", "Generative AI", "MediaPipe", "OpenCV"],
      strong: ["Solidity", "Generative AI"],
    },
    {
      group: "Cloud, Data & Tools",
      sub: "Auth, databases, deploys and security",
      items: ["Firebase", "Firestore", "Supabase", "PostgreSQL", "SQLite", "Vercel", "Tailwind", "zod", "Git & GitHub"],
      strong: ["Firebase", "Vercel"],
    },
  ],

  // Extra facts only the AI assistant uses (not shown on the page)
  assistantFacts: [
    "Completed the 10-week AICTE–EduSkills Gen AI Virtual Internship (Jan–Mar 2026), curriculum by AWS Academy, with an O (Outstanding) grade.",
    "Attended the FounderX Global Startup Summit at IIT Madras Research Park in January 2026.",
    "Also built ispeak.in with EvoDev-WWorks, Splitsa, GeoAttend and Smart Student Hub.",
  ],

  assistant: {
    greeting: "Hi! Ask me anything about Shubh's projects, hackathons, EvoDoc or availability.",
    suggestions: ["Is Shubh open to internships?", "What is Killswitch?", "Which hackathons has he done?", "What happened with EvoDoc?"],
  },
};
