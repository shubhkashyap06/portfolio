/* A tiny search engine (BM25), the "retrieval" half of RAG. It scores every passage by how many
   of the question's words it contains, giving rare words more weight than common ones. */

const STOP = new Set("a an the is are was were be been am to of and or in on at for with by about as if so what which who whom whose how why when where does do did can could would will should his her he she him it its this that these those there i me my you your we our us they them tell please give show any some has have had just also more much many get got done use uses using used know knows known work works working worked build built make makes made thing things shubh kashyap".split(" "));

// Different words, same meaning (including common Hinglish)
const SAME = {
  salary: "pay", ml: "ai", llm: "ai", "machine": "ai", hackathons: "hackathon", hackathan: "hackathon", app: "apps", application: "apps",
  teammate: "team", teammates: "team", collaborate: "team", collaboration: "team", collaborative: "team", leader: "leadership", lead: "leadership", led: "leadership", manage: "leadership",
  cost: "price", pricing: "price", free: "price", customer: "client", customers: "client", clients: "client", users: "client", website: "site", portfolio: "site", webpage: "site",
  cybersecurity: "security", cyber: "security", separate: "isolation", isolated: "isolation", secure: "security", safe: "security", hobby: "hobbies", fun: "hobbies", db: "database", databases: "database", meeting: "interview", graduation: "graduate", batch: "graduate",
  padhai: "study", kaam: "karta", karte: "karta",
};
const stem = (w) => (w.length > 4 ? w.replace(/(ing|ed|es|e|s)$/, "") : w);
export const wordsOf = (t) => t.toLowerCase().replace(/[’']/g, "").replace(/\]\([^)]*\)/g, " ").split(/[^a-z0-9+#]+/).filter(Boolean);
export const tokens = (t) => wordsOf(t).filter((w) => !STOP.has(w)).map((w) => stem(SAME[w] ?? w));

/** docs: [{ text, ... }] → (query) => best matches, each with score and cover (share of the question's words found) */
export function buildIndex(docs) {
  const rows = docs.map((d) => { const tf = new Map(), ts = tokens(d.text); ts.forEach((t) => tf.set(t, (tf.get(t) ?? 0) + 1)); return { d, tf, len: ts.length }; });
  const avg = rows.reduce((n, r) => n + r.len, 0) / rows.length;
  const df = new Map();
  rows.forEach((r) => r.tf.forEach((_, t) => df.set(t, (df.get(t) ?? 0) + 1)));
  const idf = (t) => Math.log(1 + (rows.length - (df.get(t) ?? 0) + 0.5) / ((df.get(t) ?? 0) + 0.5));
  return (query) => {
    const qs = [...new Set(tokens(query))];
    const all = qs.reduce((n, t) => n + idf(t), 0);
    if (!all) return [];
    return rows.map(({ d, tf, len }) => {
      let score = 0, found = 0;
      for (const t of qs) {
        const f = tf.get(t);
        if (!f) continue;
        score += (idf(t) * f * 2.2) / (f + 1.2 * (0.25 + (0.75 * len) / avg));
        found += idf(t);
      }
      return { ...d, score, cover: found / all };
    }).filter((r) => r.score > 0).sort((a, b) => b.score - a.score);
  };
}

/* ---- spelling: "hackthon" → "hackathon", "intership" → "internship" ---- */
function near(a, b, max) { // edit distance, swapped neighbours count as one slip
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let p2 = [], p1 = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) {
      const c = a[i - 1] === b[j - 1] ? 0 : 1;
      row[j] = Math.min(p1[j] + 1, row[j - 1] + 1, p1[j - 1] + c);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) row[j] = Math.min(row[j], p2[j - 2] + 1);
    }
    p2 = p1; p1 = row;
  }
  return p1[b.length];
}
export function speller(vocab) {
  const list = [...vocab].filter((w) => w.length > 3);
  return (text) => text.replace(/[a-z]+/gi, (raw) => {
    const w = raw.toLowerCase();
    if (w.length < 5 || vocab.has(w) || STOP.has(w)) return raw;
    const max = w.length > 7 ? 2 : 1;
    let best = raw, bestD = max + 1;
    for (const v of list) if (v[0] === w[0]) { const d = near(w, v, max); if (d < bestD) { bestD = d; best = v; } }
    return best;
  });
}
