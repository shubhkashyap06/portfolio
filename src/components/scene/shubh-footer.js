/**
 * <shubh-footer> — animated black & white footer scene.
 *
 * Framework-agnostic Web Component (no dependencies). Works in plain HTML,
 * React, Next.js, Vue, Svelte, Astro...
 *
 *   <script src="/shubh-footer.js" defer></script>   (or: import './shubh-footer.js')
 *   <shubh-footer></shubh-footer>
 *
 * Optional attributes:
 *   accent="#111111"   glasses colour (try #F5C518)
 *   speed="1"          animation speed multiplier (0.5 – 2)
 *
 * All copy lives in CONFIG below — edit it there.
 */

import { profile } from "../../data/profile.js";

(() => {
// Footer scene designed by Shubh Kashyap. Name, time zone and copyright come from src/data/profile.js.
const FIRST = profile.firstName;
const CONFIG = {
  heading: 'See you around.',
  wordmark: `${FIRST.toUpperCase()}.`,
  prompt: `${FIRST.toLowerCase()}@studio:~$ building_something_cool`,
  caption: 'Built at 2 AM. Shipped by sunrise.',
  copyright: `© ${new Date().getFullYear()} ${profile.name}`,
  hint: 'move your cursor · click me for coffee',
  timeZone: profile.timezone,
  tzLabel: 'IST',
  startCups: 3,
  lines: [
    `hi, I'm ${FIRST}.`,
    'currently: teaching an agent to ship.',
    'one more bug, then sleep. promise.',
    'software engineer by day. also by night.',
    'psst... hire me?',
  ],
  pokeLines: [
    "ow. I'm compiling.",
    'okay okay, shipping it.',
    "that's another coffee. thanks.",
    'you found the easter egg.',
    "careful, I'm in prod.",
  ],
  chips: [
    { t: '{ }', dx: -210, dy: -150 },
    { t: '</>', dx: 200, dy: -170 },
    { t: 'agent.run()', dx: -170, dy: -230 },
    { t: 'git push', dx: 230, dy: -110 },
    { t: '01101', dx: -250, dy: -80 },
    { t: 'ship()', dx: 170, dy: -240 },
  ],
  tokens: [
    'import torch', 'def think():', '  return idea', 'await agent.run()', 'model.fit(x, y)', '</>',
    'const ship = true', 'git push origin main', 'npm run dev', '01001101', '{ ... }', 'embed(text)',
    'for t in tokens:', '  yield answer', '// 2:46 AM', 'fix: one more bug', 'rag.query(q)', 'λ → build',
    'while (true) learn()', 'async () => {}', 'prompt.tune()', 'deploy --prod', 'SELECT * FROM ideas', 'vector.search(k=5)',
  ],
};

const POKE_MS = 2600;
const MOUTH = 'M190,163 Q200,168 210,163';
const MOUTH_OPEN = 'M190,162 Q200,174 210,162 Q200,166 190,162 Z';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const CSS = /* css */ `
:host{display:block;--accent:#111;--spd:1;--hyp:1;--hz:380px;--cs:1;--stage:530px;
  --paper:#F2F2EF;--ink:#111;font-family:'Bricolage Grotesque',system-ui,sans-serif}
*{box-sizing:border-box}
.root{background:#000;overflow:hidden}
.mono{font-family:'JetBrains Mono',ui-monospace,monospace}

/* top band + bottom strip */
.band{min-height:150px;padding:24px clamp(20px,15vw,216px);display:flex;flex-wrap:wrap;gap:16px;align-items:center;justify-content:space-between}
.band h2{margin:0;font-size:clamp(36px,4.5vw,64px);font-weight:500;letter-spacing:-.03em;color:#fff}
.top{display:flex;align-items:center;gap:10px;color:#fff;font-size:16px;text-decoration:none;padding:12px 0}
.top:hover{color:#bdbdbd}
.top svg{fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.strip{min-height:56px;padding:12px clamp(20px,15vw,216px);display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;font-size:13px;color:#A3A3A3}

/* stage */
.stage{position:relative;height:var(--stage);background:var(--paper);overflow:hidden;cursor:crosshair;touch-action:pan-y}
.layer{position:absolute;left:0;top:0;width:100%;height:var(--hz)}
.wordrow{position:absolute;left:0;top:46px;width:100%;overflow:hidden}
.track{display:flex;width:max-content;animation:marq calc(60s / var(--spd)) linear infinite}
.word{font-size:320px;font-weight:800;font-variation-settings:"wdth" 80;line-height:1;letter-spacing:-.05em;white-space:pre}
.outline{color:transparent;-webkit-text-stroke:1.5px rgba(17,17,17,.18)}
.solid{color:var(--ink)}
.spot{--sx:50%;--sy:150px;
  -webkit-mask-image:radial-gradient(circle 150px at var(--sx) var(--sy),#000 55%,transparent 100%);
  mask-image:radial-gradient(circle 150px at var(--sx) var(--sy),#000 55%,transparent 100%)}
@keyframes marq{to{transform:translateX(-50%)}}

.cols{overflow:hidden;
  -webkit-mask-image:linear-gradient(to bottom,transparent,#000 22%,#000 72%,transparent);
  mask-image:linear-gradient(to bottom,transparent,#000 22%,#000 72%,transparent)}
.codecol{position:absolute;top:0;font-size:12px;line-height:24px;color:var(--ink);white-space:pre;
  animation:rise linear infinite}
@keyframes rise{to{transform:translateY(-50%)}}

.scan{position:absolute;left:0;top:0;width:100%;height:1px;background:var(--ink);animation:scan calc(7s / var(--spd)) linear infinite}
@keyframes scan{0%{transform:translateY(0);opacity:0}10%,90%{opacity:.35}100%{transform:translateY(var(--hz));opacity:0}}

.lens{position:absolute;left:0;top:0;width:300px;height:300px;pointer-events:none;will-change:transform}
.ring{width:300px;height:300px;border:1.5px dashed rgba(17,17,17,.45);border-radius:50%;animation:spin calc(14s / var(--spd)) linear infinite}
.cross-v{position:absolute;left:150px;top:142px;width:1px;height:16px;background:var(--ink)}
.cross-h{position:absolute;left:142px;top:150px;width:16px;height:1px;background:var(--ink)}
.coords{position:absolute;left:236px;top:20px;padding:3px 7px;background:var(--ink);color:#fff;font-size:10px;white-space:nowrap}
@keyframes spin{to{transform:rotate(360deg)}}

.floor{position:absolute;left:0;top:var(--hz);width:100%;height:calc(var(--stage) - var(--hz));overflow:hidden;
  perspective:420px;perspective-origin:50% 0%;
  -webkit-mask-image:linear-gradient(to bottom,transparent,#000 45%);mask-image:linear-gradient(to bottom,transparent,#000 45%)}
.plane{position:absolute;left:-50%;top:0;width:200%;height:420px;transform-origin:50% 0%;transform:rotateX(70deg);
  background-image:linear-gradient(rgba(17,17,17,.55) 1.5px,transparent 1.5px),linear-gradient(90deg,rgba(17,17,17,.55) 1.5px,transparent 1.5px);
  background-size:48px 48px;animation:floor calc(1.4s / var(--spd)) linear infinite}
@keyframes floor{to{background-position:0 48px}}
.horizon{position:absolute;left:0;top:var(--hz);width:100%;height:1.5px;background:var(--ink)}

/* character */
.poke{all:unset;position:absolute;left:50%;top:calc(var(--hz) - 363px);width:440px;height:462px;margin-left:-220px;
  cursor:pointer;border-radius:24px;transform:scale(var(--cs));transform-origin:50% 363px}
.poke:focus-visible{outline:2px solid var(--ink);outline-offset:4px}
.body{display:block;position:relative;width:440px;height:462px}
.body.jolt{animation:jolt .5s cubic-bezier(.3,1.6,.5,1)}
@keyframes jolt{35%{transform:translateY(-12px)}}
svg.char{display:block;overflow:visible}
.ink{fill:#fff;stroke:#111;stroke-width:3;stroke-linejoin:round;stroke-linecap:round}
.blk{fill:#111}
.line{fill:none;stroke:#111;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.brow{fill:none;stroke:#111;stroke-width:4.5;stroke-linecap:round}
.glass{fill:none;stroke:var(--accent);stroke-width:2.6;stroke-linecap:round}
.wtrim{fill:none;stroke:#fff;stroke-width:2.5;stroke-linecap:round}
.collar{fill:#111;stroke:#fff;stroke-width:2;stroke-linejoin:round}
.hl{fill:none;stroke:#fff;stroke-width:1.6;stroke-linecap:round;opacity:.5}
.svgtxt{font-family:'JetBrains Mono',ui-monospace,monospace;font-weight:500;text-anchor:middle}
.steamp{fill:none;stroke:#111;stroke-width:2;stroke-linecap:round}
.brows{transition:transform .2s}

.head{animation:bob calc(2.6s / var(--spd) / var(--hyp)) ease-in-out infinite alternate}
@keyframes bob{to{transform:translateY(1.8px)}}
.eyes{transform-box:fill-box;transform-origin:center;animation:blink 4.8s infinite}
@keyframes blink{0%,91%,97%,100%{transform:scaleY(1)}94%{transform:scaleY(.1)}}
.armL,.armR{animation:type calc(.3s / var(--spd) / var(--hyp)) ease-in-out infinite alternate}
.armR{animation-delay:-.15s}
@keyframes type{to{transform:translateY(1.6px)}}
.steam{animation:steam calc(3.2s / var(--spd) / var(--hyp)) ease-in-out infinite}
.steam2{animation-delay:-1.6s}
@keyframes steam{0%{transform:translateY(4px);opacity:0}40%{opacity:.9}100%{transform:translateY(-10px);opacity:0}}
.leaf{transform-box:view-box;transform-origin:80px 310px;animation:sway calc(5s / var(--spd)) ease-in-out infinite alternate}
@keyframes sway{from{transform:rotate(-3deg)}to{transform:rotate(3deg)}}

.chip{position:absolute;left:220px;top:250px;padding:4px 9px;border-radius:999px;background:var(--ink);color:#fff;
  font-size:11px;font-weight:500;white-space:nowrap;opacity:0;pointer-events:none;
  animation:float calc(6s / var(--spd) / var(--hyp)) ease-out infinite}
@keyframes float{0%{transform:translate(-50%,0) scale(.7);opacity:0}15%,80%{opacity:1}
  100%{transform:translate(calc(-50% + var(--dx)),var(--dy)) scale(1);opacity:0}}

/* overlays */
.bubble{position:absolute;left:calc(50% + 92px);top:84px;max-width:300px;padding:12px 16px;background:#fff;
  border:1.5px solid var(--ink);border-radius:16px 16px 16px 4px;font-size:13px;line-height:1.45;color:var(--ink);
  box-shadow:4px 4px 0 var(--ink)}
.bubble.pop{animation:pop .4s cubic-bezier(.3,1.5,.5,1)}
@keyframes pop{from{transform:scale(.85);opacity:0}}
.pill{padding:8px 14px;border:1.5px solid var(--ink);border-radius:999px;background:var(--paper);font-size:12px;color:var(--ink)}
.hud-l{position:absolute;left:clamp(16px,15vw,216px);top:28px;display:flex;align-items:center;gap:10px}
.hud-r{position:absolute;right:clamp(16px,15vw,216px);top:28px;display:flex;gap:8px}
.pill.dark{background:var(--ink);color:#fff}
.dot{width:8px;height:8px;border-radius:50%;background:var(--ink);animation:pulse 1.4s ease-in-out infinite}
@keyframes pulse{50%{opacity:.2}}
.caret{animation:caret 1s steps(1) infinite}
@keyframes caret{50%{opacity:0}}
.hint{position:absolute;left:clamp(16px,15vw,216px);bottom:20px;padding:6px 12px;border-radius:999px;background:var(--paper);
  border:1px solid rgba(17,17,17,.35);font-size:11px;color:#3a3a3a}

/* small screens */
@media (max-width:760px){
  :host{--stage:480px;--hz:360px;--cs:.78}
  .word{font-size:170px}
  .wordrow{top:110px}
  .bubble{left:16px;right:16px;top:64px;max-width:none}
  .hud-l{top:16px}.hud-r{top:16px}
  .hud-prompt,.hud-cups,.lens{display:none}
  .hint{bottom:12px}
}

@media (prefers-reduced-motion:reduce){
  *,*::before,*::after{animation:none!important}
  .chip{display:none}
}
`;

const CHARACTER_SVG = /* svg */ `
<svg class="char" width="440" height="462" viewBox="0 0 400 420" aria-hidden="true">
  <ellipse cx="200" cy="412" rx="175" ry="9" style="fill:#111;opacity:.14"/>
  <rect x="48" y="340" width="8" height="72" class="blk"/>
  <rect x="344" y="340" width="8" height="72" class="blk"/>

  <rect x="184" y="160" width="32" height="48" class="ink"/>
  <path class="blk" d="M92,336 L98,252 C102,222 130,206 166,200 L234,200 C270,206 298,222 302,252 L308,336 Z"/>
  <path class="ink" d="M185,200 L215,200 L200,222 Z"/>
  <path class="collar" d="M182,198 L166,214 L184,232 L196,220 Z"/>
  <path class="collar" d="M218,198 L234,214 L216,232 L204,220 Z"/>
  <path class="wtrim" d="M200,224 L200,262"/>
  <circle cx="200" cy="236" r="2.2" fill="#fff"/>
  <circle cx="200" cy="250" r="2.2" fill="#fff"/>
  <path class="wtrim" d="M100,266 Q114,261 128,262"/>
  <path class="wtrim" d="M272,262 Q286,261 300,266"/>

  <g class="armL"><path class="ink" d="M102,268 L126,264 L160,326 L142,330 Z"/></g>
  <g class="armR">
    <path class="ink" d="M298,268 L274,264 L240,326 L258,330 Z"/>
    <rect x="251" y="294.5" width="32" height="11" rx="2" class="blk" transform="rotate(30 267 300)"/>
    <circle cx="267" cy="300" r="6.5" class="ink" style="stroke-width:2.4"/>
    <path class="line" d="M267,300 L267,296.5 M267,300 L269.5,301.5" style="stroke-width:1.4"/>
  </g>

  <g class="head">
    <ellipse cx="150" cy="124" rx="9" ry="14" class="ink"/>
    <ellipse cx="250" cy="124" rx="9" ry="14" class="ink"/>
    <path class="ink" d="M151,96 C151,64 249,64 249,96 L249,132 C249,168 226,190 200,190 C174,190 151,168 151,132 Z"/>
    <path class="blk" d="M151,122 L151,132 C151,168 174,190 200,190 C226,190 249,168 249,132 L249,122 C247,150 236,172 200,175 C164,172 153,150 151,122 Z"/>
    <rect x="197" y="167" width="6" height="9" rx="2" class="blk"/>
    <path class="blk" d="M183,156 Q192,149 200,153 Q208,149 217,156 Q208,157 200,157.5 Q192,157 183,156 Z"/>
    <path class="line mouth" d="${MOUTH}"/>
    <path class="line" d="M201,124 Q196,139 199,143 Q203,145 207,142" style="stroke-width:2"/>
    <g class="eyes"><g class="pupils">
      <ellipse cx="179" cy="121" rx="3.6" ry="4.4" class="blk"/>
      <ellipse cx="221" cy="121" rx="3.6" ry="4.4" class="blk"/>
    </g></g>
    <g class="brows">
      <path class="brow" d="M165,104 Q177,98 190,102"/>
      <path class="brow" d="M210,102 Q223,98 235,104"/>
    </g>
    <g class="glass">
      <circle cx="179" cy="121" r="15"/>
      <circle cx="221" cy="121" r="15"/>
      <path d="M194,119 Q200,114 206,119"/>
      <path d="M164,118 L151,115"/>
      <path d="M236,118 L249,115"/>
    </g>
    <path class="blk" d="M146,122 C136,86 146,52 180,42 C206,30 252,38 260,70 C266,92 260,110 252,122 L248,104 C245,96 241,92 236,88 Q224,100 206,93 Q190,104 174,95 Q164,105 156,100 C152,106 150,114 146,122 Z"/>
    <path class="hl" d="M176,52 Q200,44 226,52"/>
    <path class="hl" d="M164,68 Q194,56 238,64"/>
    <path class="hl" d="M230,46 Q250,58 253,82"/>
  </g>

  <rect x="140" y="238" width="120" height="90" rx="8" class="ink"/>
  <text x="200" y="290" class="svgtxt" style="font-size:20px;fill:#111">&lt;/&gt;</text>
  <circle cx="240" cy="256" r="9" class="blk"/>
  <text x="240" y="259" class="svgtxt" style="font-size:8px;fill:#fff">AI</text>
  <rect x="128" y="324" width="144" height="7" rx="2" class="blk"/>
  <rect x="28" y="330" width="344" height="12" rx="2" class="blk"/>

  <path class="steam steamp" d="M305,292 q-5,-7 0,-14 q5,-7 0,-14"/>
  <path class="steam steam2 steamp" d="M315,292 q-5,-7 0,-14 q5,-7 0,-14"/>
  <path class="line" d="M322,309 q10,0 10,8 q0,8 -10,8" style="stroke-width:3"/>
  <rect x="298" y="300" width="24" height="30" rx="3" class="ink"/>
  <text x="310" y="319" class="svgtxt mug" style="font-size:8px;fill:#111">#${CONFIG.startCups}</text>

  <g class="leaf">
    <path class="blk" d="M80,310 C70,296 72,282 80,276 C88,282 90,296 80,310 Z"/>
    <path class="blk" d="M80,310 C66,304 60,294 62,287 C72,289 78,300 80,310 Z"/>
    <path class="blk" d="M80,310 C94,304 100,294 98,287 C88,289 82,300 80,310 Z"/>
  </g>
  <path class="ink" d="M64,330 L68,309 L92,309 L96,330 Z"/>
</svg>`;

function markup() {
  const word = esc(`${CONFIG.wordmark}  `.repeat(3));
  const track = (cls) => `<div class="track"><span class="word ${cls}">${word}</span><span class="word ${cls}">${word}</span></div>`;
  const chips = CONFIG.chips
    .map((c, i) => `<span class="chip mono" style="--dx:${c.dx}px;--dy:${c.dy}px;animation-delay:${-i}s">${esc(c.t)}</span>`)
    .join('');
  return `
  <footer class="root">
    <div class="band">
      <h2>${esc(CONFIG.heading)}</h2>
      <a class="top" href="#top">Back to top
        <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>
      </a>
    </div>

    <div class="stage">
      <div class="layer words" aria-hidden="true">
        <div class="wordrow">${track('outline')}</div>
        <div class="layer spot"><div class="wordrow">${track('solid')}</div></div>
      </div>
      <div class="layer cols mono" aria-hidden="true"></div>
      <div class="scan" aria-hidden="true"></div>
      <div class="lens mono" aria-hidden="true">
        <div class="ring"></div><div class="cross-v"></div><div class="cross-h"></div>
        <div class="coords">x:0 y:0</div>
      </div>
      <div class="floor" aria-hidden="true"><div class="plane"></div></div>
      <div class="horizon" aria-hidden="true"></div>

      <button class="poke" type="button" aria-label="Poke ${esc(FIRST)}, he grabs another coffee">
        <span class="body">${CHARACTER_SVG}${chips}</span>
      </button>

      <div class="bubble mono" aria-live="polite"><span class="say"></span><span class="caret">▍</span></div>

      <div class="hud-l pill mono">
        <span class="dot"></span><span style="font-weight:500">LIVE</span>
        <span class="hud-prompt" style="color:#4a4a4a">${esc(CONFIG.prompt)}<span class="caret">▍</span></span>
      </div>
      <div class="hud-r mono">
        <div class="pill hud-cups">coffee #<span class="cups">${CONFIG.startCups}</span></div>
        <div class="pill dark"><span class="clock">--:--:--</span> ${esc(CONFIG.tzLabel)}</div>
      </div>
      <div class="hint mono">${esc(CONFIG.hint)}</div>
    </div>

    <div class="strip"><span>${esc(CONFIG.caption)}</span><span>${esc(CONFIG.copyright)}</span></div>
  </footer>`;
}

function ensureFonts() {
  // @font-face does not work from inside a shadow root, so load fonts on the page once.
  if (document.querySelector('link[data-shubh-fonts]')) return;
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.dataset.shubhFonts = '';
  link.href = 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&family=JetBrains+Mono:wght@400;500&display=swap';
  document.head.appendChild(link);
}

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

class ShubhFooter extends HTMLElement {
  static get observedAttributes() { return ['accent', 'speed']; }

  connectedCallback() {
    if (!this.shadowRoot) {
      const root = this.attachShadow({ mode: 'open' });
      root.innerHTML = `<style>${CSS}</style>${markup()}`;
      const q = (s) => root.querySelector(s);
      this.el = {
        stage: q('.stage'), words: q('.words'), spot: q('.spot'), cols: q('.cols'), lens: q('.lens'),
        coords: q('.coords'), svg: q('svg.char'), pupils: q('.pupils'), brows: q('.brows'), mouth: q('.mouth'),
        body: q('.body'), poke: q('.poke'), bubble: q('.bubble'), say: q('.say'), cups: q('.cups'),
        mug: q('.mug'), clock: q('.clock'), top: q('.top'),
      };
      this._buildColumns();
      this.s = { hover: false, mx: 0, my: 0, pokes: 0, pokeAt: -1e9, start: performance.now(), line: -1, text: '', sec: -1 };
      this.reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      this.el.stage.addEventListener('pointermove', (e) => {
        const r = this.el.stage.getBoundingClientRect();
        this.s.hover = true; this.s.mx = e.clientX - r.left; this.s.my = e.clientY - r.top;
        if (this.reduce) this._frame(performance.now());
      });
      this.el.stage.addEventListener('pointerleave', () => { this.s.hover = false; });
      this.el.poke.addEventListener('click', () => this._poke());
      this.el.top.addEventListener('click', (e) => {
        e.preventDefault();
        if (window.__lenis) window.__lenis.scrollTo(0, { duration: 1.6 });
        else window.scrollTo({ top: 0, behavior: this.reduce ? 'auto' : 'smooth' });
      });
    }
    this._applyAttrs();

    this.visible = true;
    this.io = new IntersectionObserver(([entry]) => {
      this.visible = entry.isIntersecting;
      if (this.visible) this._start();
    });
    this.io.observe(this);
    this._start();
    this.clockTimer = setInterval(() => this._clock(), 1000);
    this._clock();
    if (this.reduce) this._frame(performance.now());
  }

  disconnectedCallback() {
    cancelAnimationFrame(this.raf); this.raf = 0;
    clearInterval(this.clockTimer);
    clearTimeout(this.pokeTimer);
    if (this.io) this.io.disconnect();
  }

  attributeChangedCallback() { if (this.shadowRoot) this._applyAttrs(); }

  _applyAttrs() {
    this.style.setProperty('--accent', this.getAttribute('accent') || '#111111');
    this.style.setProperty('--spd', this.getAttribute('speed') || '1');
  }

  _buildColumns() {
    const durs = [38, 30, 44, 34, 40, 28, 46, 32, 36, 42];
    const ops = [0.22, 0.14, 0.28, 0.16, 0.12, 0.12, 0.18, 0.26, 0.15, 0.22];
    const T = CONFIG.tokens;
    for (let i = 0; i < 10; i++) {
      const lines = [];
      for (let k = 0; k < 14; k++) lines.push(T[(i * 5 + k) % T.length]);
      const col = document.createElement('div');
      col.className = 'codecol';
      col.style.left = `${2 + i * 10}%`;
      col.style.opacity = ops[i];
      col.style.animationDuration = `calc(${durs[i]}s / var(--spd))`;
      col.style.animationDelay = `${-i * 4}s`;
      col.textContent = lines.concat(lines).join('\n');
      this.el.cols.appendChild(col);
    }
  }

  _start() {
    if (this.reduce || this.raf || !this.visible || !this.isConnected) return;
    const loop = (now) => {
      if (!this.visible || !this.isConnected) { this.raf = 0; return; }
      this._frame(now);
      this.raf = requestAnimationFrame(loop);
    };
    this.raf = requestAnimationFrame(loop);
  }

  _frame(now) {
    const { el, s } = this;
    const W = el.stage.clientWidth;
    const cx = W / 2;
    const t = now - s.start;

    let mx, my;
    if (s.hover) { mx = s.mx; my = s.my; }
    else if (this.reduce) { mx = cx + W * 0.15; my = 180; }
    else { mx = cx + W * 0.3 * Math.sin(t / 2600); my = 175 + 95 * Math.sin(t / 1700 + 1); }

    // parallax + spotlight
    const px = -(mx - cx) / 30, py = -(my - 190) / 40;
    el.words.style.transform = `translate(${px}px,${py}px)`;
    el.spot.style.setProperty('--sx', `${mx - px}px`);
    el.spot.style.setProperty('--sy', `${my - py}px`);
    el.cols.style.transform = `translateX(${(mx - cx) / 60}px)`;
    el.lens.style.transform = `translate(${mx - 150}px,${my - 150}px)`;
    const label = `x:${Math.round(mx)} y:${Math.round(my)}`;
    if (el.coords.textContent !== label) el.coords.textContent = label;

    // eyes follow the pointer
    const sr = el.stage.getBoundingClientRect();
    const cr = el.svg.getBoundingClientRect();
    const ex = cr.left - sr.left + cr.width * 0.5;
    const ey = cr.top - sr.top + cr.height * (121 / 420);
    el.pupils.setAttribute('transform', `translate(${clamp((mx - ex) / 90, -3.5, 3.5).toFixed(2)} ${clamp((my - ey) / 90, -2.5, 3).toFixed(2)})`);

    // speech bubble
    const poking = now - s.pokeAt < POKE_MS;
    let lineId, text;
    if (poking) {
      lineId = `p${s.pokes}`;
      text = CONFIG.pokeLines[(s.pokes - 1) % CONFIG.pokeLines.length];
    } else if (this.reduce) {
      lineId = 'l0'; text = CONFIG.lines[0];
    } else {
      const hold = 50;
      const total = CONFIG.lines.reduce((n, l) => n + l.length + hold, 0);
      let f = Math.floor(t / 45) % total;
      for (let j = 0; j < CONFIG.lines.length; j++) {
        const span = CONFIG.lines[j].length + hold;
        if (f < span) { lineId = `l${j}`; text = CONFIG.lines[j].slice(0, Math.min(f, CONFIG.lines[j].length)); break; }
        f -= span;
      }
    }
    if (lineId !== s.line) {
      s.line = lineId;
      el.bubble.classList.remove('pop'); void el.bubble.offsetWidth; el.bubble.classList.add('pop');
    }
    if (text !== s.text) { s.text = text; el.say.textContent = text; }
  }

  _poke() {
    const { el, s } = this;
    s.pokes += 1;
    s.pokeAt = performance.now();
    const cups = CONFIG.startCups + s.pokes;
    el.cups.textContent = cups;
    el.mug.textContent = `#${cups}`;
    el.body.classList.remove('jolt'); void el.body.offsetWidth; el.body.classList.add('jolt');
    this.style.setProperty('--hyp', '3');
    el.brows.setAttribute('transform', 'translate(0 -4)');
    el.mouth.setAttribute('d', MOUTH_OPEN);
    if (this.reduce) this._frame(performance.now());
    clearTimeout(this.pokeTimer);
    this.pokeTimer = setTimeout(() => {
      this.style.setProperty('--hyp', '1');
      el.brows.setAttribute('transform', 'translate(0 0)');
      el.mouth.setAttribute('d', MOUTH);
      if (this.reduce) this._frame(performance.now());
    }, POKE_MS);
  }

  _clock() {
    try {
      this.el.clock.textContent = new Intl.DateTimeFormat('en-GB', {
        hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false, timeZone: CONFIG.timeZone,
      }).format(new Date());
    } catch (e) { /* unsupported time zone: leave as is */ }
  }
}

if (!customElements.get('shubh-footer')) customElements.define('shubh-footer', ShubhFooter);
})();
