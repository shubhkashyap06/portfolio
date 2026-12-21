// =====================================================================
//  EXTRA ANSWERS FOR THE "ASK AI" CHAT.
//  The chat already knows everything in profile.js. Add anything else here:
//    ask:    a few ways someone might ask it (3-5 is plenty; wording needn't be exact)
//    answer: what the chat says. [label](url) makes a link, **text** makes bold.
//  Nothing is sent anywhere: the search runs in the visitor's browser.
// =====================================================================
import { profile as p } from "./profile.js";

const mail = `[${p.email}](mailto:${p.email})`;

export const knowledge = [
  {
    ask: ["does he work well in a team", "team player", "has he worked with teammates", "collaboration"],
    answer: "Yes. He competed at Heisen Hack as part of Team AltMind (Top 20 of 600), co-founded EvoDoc, and co-organised Confluence 1.0, a hackathon with 100+ teams.",
  },
  {
    ask: ["leadership experience", "has he led anything", "did he manage people", "mentoring"],
    answer: "He was co-founder and CTO of EvoDoc, and he co-organised and mentored at Confluence 1.0, a 36-hour online hackathon with 100+ teams.",
  },
  {
    ask: ["security experience", "does he know cybersecurity", "secure coding", "how does he handle security"],
    answer: "Security runs through his projects. [PanelKit](/projects/panelkit) has tenant isolation on every route, server-side token checks, validated input, a strict CSP and rate limiting. [Killswitch](/projects/killswitch) freezes a DeFi vault before an exploit can drain it.",
  },
  {
    ask: ["does he have real clients", "real users", "is anyone using his products", "paying customers", "production experience"],
    answer: "Yes. His first client, a school in Patna, uses [PanelKit](/projects/panelkit) in production: its staff update their own website without a developer.",
  },
  {
    ask: ["ai projects", "machine learning experience", "computer vision", "ml projects", "has he built anything with llm"],
    answer: "He built an AI gym instructor with MediaPipe and OpenCV at Heisen Hack, uses LLM-backed heuristics to score threats in [Killswitch](/projects/killswitch), and finished a 10-week Gen AI internship (AWS Academy curriculum) with an O grade.",
  },
  {
    ask: ["mobile apps", "android app", "ios app", "app development"],
    answer: "Flutter and Dart are in his stack, and [TaskOrbit](/projects/taskorbit) is built mobile-first with swipe gestures. The projects on this site are web apps.",
  },
  {
    ask: ["databases he knows", "which database", "nosql", "data storage"],
    answer: "Firestore, Supabase, PostgreSQL and SQLite. [PanelKit](/projects/panelkit) runs on Firestore and [TaskOrbit](/projects/taskorbit) on Supabase.",
  },
  {
    ask: ["how much does panelkit cost", "is panelkit free", "panelkit price", "pricing"],
    answer: "You can run your own copy of [PanelKit](/projects/panelkit): the free Firebase and Vercel tiers are enough to start. For help setting it up, email " + mail + ".",
  },
  {
    ask: ["how was this website made", "who built this website", "what is this site built with", "did he make this portfolio himself"],
    answer: "This site is React and Vite with no UI kit. The race game is plain canvas, and this chat is a small search engine running in your browser over Shubh's own content. The code is on his [GitHub](https://github.com/shubhkashyap06/portfolio).",
  },
  {
    ask: ["when will he graduate", "graduation year", "passing out year", "which batch"],
    answer: "He started his B.Tech at SRM in 2025. His graduation date isn't listed here, so check with him at " + mail + ".",
  },
  {
    ask: ["hobbies", "what does he do for fun", "free time", "interests", "weekends"],
    answer: "He spends his weekends at hackathons, and likes turning everyday problems into apps people actually use. He also turned his life story into a [car race](/journey/index.html).",
  },
  {
    ask: ["schedule an interview", "book a meeting", "set up a chat", "when can he start", "notice period"],
    answer: `Email him at ${mail} with a time that suits you and he'll confirm. He's in India (IST, UTC+5:30).`,
  },
  {
    ask: ["how does killswitch work", "how does he stop flash loan attacks", "how does it stop exploits", "how does killswitch detect attacks"],
    answer: "[Killswitch](/projects/killswitch) has two lines of defence: the vault contract caps any single withdrawal at 30% of its value, and a monitoring engine checks the mempool every 400 ms, scores what it sees, and freezes the vault once the threat score passes 80. In the rug-pull test, that took about 1.2 seconds.",
  },
  {
    ask: ["how does panelkit keep data separate", "is panelkit secure", "can one client see another client's content", "tenant isolation"],
    answer: "Every [PanelKit](/projects/panelkit) route checks which site you belong to, tokens are verified on the server, all input is validated, and the security rules are tested on the Firebase emulators. So one client can't reach another's content.",
  },
  {
    ask: ["does panelkit work with wordpress", "does it work with webflow", "which sites does panelkit support", "can i use panelkit on my own website"],
    answer: "Yes, [PanelKit](/projects/panelkit) works with any website: you add one ~9 KB script. There's also a typed JS SDK with React hooks and a Python client.",
  },
  {
    ask: ["kya karta hai", "shubh kya kaam karta hai", "kya karte ho"],
    answer: "Shubh SRM Kattankulathur mein B.Tech CSE kar raha hai, aur full-stack aur AI projects banata hai, jaise [PanelKit](/projects/panelkit), jo Patna ke ek school mein live hai. Woh internships ke liye open hai.",
  },
  {
    ask: ["what can i ask you", "what can you do", "help", "what do you know"],
    answer: "Ask me about Shubh's projects, hackathons, skills, EvoDoc, education, availability, or how to reach him.",
  },
];
