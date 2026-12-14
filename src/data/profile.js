// =====================================================================
//  EVERYTHING ABOUT YOU LIVES HERE.
//  The whole site AND the AI assistant read from this one file.
//  Replace every [bracketed] placeholder with your real details.
// =====================================================================

export const profile = {
  name: "Shubh Kashyap",
  firstName: "Shubh",
  initials: "SK",
  role: "Software Engineer & Founder",
  location: "India",
  timezone: "Asia/Kolkata",
  status: "Open to engineering and founding-team roles",
  email: "you@example.com",
  resume: "/resume.pdf", // put resume.pdf inside /public
  photo: "/me.jpg", // put me.jpg inside /public (a monogram shows until you do)

  socials: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/your-username" },
    { label: "GitHub", url: "https://github.com/your-username" },
    { label: "X", url: "https://x.com/your-username" },
  ],

  startedCoding: { year: 2016, when: "8th class" },

  // Big hero headline (two lines)
  headline: ["Software", "engineer."],

  // The rotating line under the hero
  rotating: ["Founder", "Ex-CTO at Evodoc", "Full-stack engineer", "Still learning, every day"],

  intro:
    "I wrote my first program in 8th class and never stopped. I've founded a company, led engineering as CTO at Evodoc, and learned the hard way from a venture that didn't work. I like owning a problem end to end, from the first commit to the first paying customer.",

  // Oldest first. status: "shipped" | "deprecated" | "current"
  journey: [
    {
      version: "v0.1",
      when: "8th class",
      title: "Hello, world",
      org: "Self-taught",
      status: "shipped",
      summary: "[The first thing you built: a game, a school website, a bot.] That's where it started.",
    },
    {
      version: "v1.0",
      when: "20XX",
      title: "Founder",
      org: "[First company]",
      status: "shipped",
      summary: "[What it does, and one proof point: customers, revenue, users.]",
    },
    {
      version: "v2.0",
      when: "20XX – 20XX",
      title: "Co-founder",
      org: "[Second venture]",
      status: "deprecated",
      summary: "[One line on what it was and who it was for.]",
      lesson: "[The honest lesson, e.g. talk to 50 customers before writing code.]",
    },
    {
      version: "v3.0",
      when: "20XX – 20XX",
      title: "Chief Technology Officer",
      org: "Evodoc",
      status: "shipped",
      summary: "[What you built and led: platform, team size, architecture, one result with a number.]",
    },
    {
      version: "v4.0",
      when: "Now",
      title: "Learning, and looking for the next build",
      org: "Open to roles",
      status: "current",
      summary: "[What you're going deep on now.] Looking for a team where I can own outcomes, not just tickets.",
    },
  ],

  // Each project gets its own page at /projects/<slug>.
  // Demo video: drop an .mp4 at public/videos/<slug>.mp4 (and optionally a poster .jpg).
  // No video yet? The page shows a generated preview instead. Prefer YouTube? Set youtube: "VIDEO_ID".
  projects: [
    {
      slug: "evodoc-platform",
      title: "Evodoc platform",
      role: "CTO",
      status: "In production",
      year: "20XX",
      timeline: "[e.g. 18 months]",
      team: "[e.g. 6 engineers]",
      tagline: "[One line: what it is and who it's for.]",
      stack: ["React", "Node.js", "PostgreSQL", "AWS"],
      color: "#2fb67c",
      live: "https://evodoc.example.com",
      repo: null,
      highlights: [
        { value: "[10k+]", label: "[users]" },
        { value: "[40%]", label: "[lower infra cost]" },
        { value: "[6]", label: "[engineers hired]" },
      ],
      story: [
        { heading: "The problem", body: "[What was broken or missing, and for whom. Keep it concrete.]" },
        { heading: "What I built", body: "[The product, the architecture you chose and why, and what you owned personally.]" },
        { heading: "The hard part", body: "[The toughest technical or team challenge, and how you got through it.]" },
        { heading: "What happened", body: "[Results: users, revenue, speed, what you'd do differently.]" },
      ],
    },
    {
      slug: "startup-product",
      title: "[Startup product]",
      role: "Founder",
      status: "Shipped",
      year: "20XX",
      timeline: "[e.g. 1 year]",
      team: "[e.g. 3 people]",
      tagline: "[What it did and who used it.]",
      stack: ["Next.js", "Firebase", "Stripe"],
      color: "#f5a524",
      live: "https://example.com",
      repo: null,
      highlights: [],
      story: [
        { heading: "The problem", body: "[Why you started it.]" },
        { heading: "What I built", body: "[The first version and how it grew.]" },
        { heading: "What happened", body: "[Traction, and what you learned as a founder.]" },
      ],
    },
    {
      slug: "side-project",
      title: "[Side project]",
      role: "Solo builder",
      status: "Open source",
      year: "20XX",
      timeline: "[e.g. 3 weekends]",
      team: "Just me",
      tagline: "[Something you built to learn. It shows curiosity.]",
      stack: ["Python", "FastAPI", "LLMs"],
      color: "#a78bfa",
      live: "https://example.com",
      repo: "https://github.com/your-username",
      highlights: [],
      story: [
        { heading: "Why I built it", body: "[The itch you were scratching.]" },
        { heading: "How it works", body: "[A short tour of the interesting bits.]" },
        { heading: "What I learned", body: "[The skill this project gave you.]" },
      ],
    },
  ],

  skills: [
    {
      group: "Engineering",
      items: [
        { name: "React", note: "Built Evodoc's web app" },
        { name: "Node.js", note: "APIs and backend services in production" },
        { name: "Python", note: "Automation, data and AI work" },
        { name: "PostgreSQL", note: "Primary database across my products" },
        { name: "AWS", note: "Ran production infrastructure" },
        { name: "Docker", note: "Repeatable deploys" },
      ],
    },
    {
      group: "Leadership",
      items: [
        { name: "Hiring", note: "Built the engineering team as CTO" },
        { name: "Architecture", note: "Chose Evodoc's stack and system design" },
        { name: "Delivery", note: "Shipped on a startup clock" },
        { name: "Mentoring", note: "Code reviews and growing junior engineers" },
      ],
    },
    {
      group: "Business",
      items: [
        { name: "0 → 1", note: "Took ideas from nothing to launched" },
        { name: "Product", note: "Turned user conversations into roadmap" },
        { name: "Fundraising", note: "Pitched investors and early customers" },
        { name: "Resilience", note: "Shut a company down and kept building" },
      ],
    },
  ],

  // Extra facts only the AI assistant uses (not shown on the page)
  assistantFacts: [
    "Prefers small, fast teams where engineers talk to users.",
    "[Notice period / availability, e.g. can join in 2 weeks.]",
    "[Preferred locations or remote.]",
  ],

  assistant: {
    greeting: "Hi! Ask me anything about the work, the startups, or availability.",
    suggestions: ["Are you open to work?", "What did you do at Evodoc?", "Why did the startup fail?", "What's your stack?"],
  },
};
