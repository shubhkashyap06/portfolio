/* "Shatter" close, shared by the AI panel: a copy of the panel is laid over the real one
   (which hides at once), every letter and icon in the copy drops with gravity, tumbles and
   bounces off the bottom, fades, and the empty card shrinks away. Working on a copy keeps
   React's own DOM untouched. */

export function shatterClose(el, { onDone } = {}) {
  if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return onDone?.();
  const box = el.getBoundingClientRect();
  const ghost = el.cloneNode(true);
  ghost.removeAttribute("id");
  ghost.setAttribute("aria-hidden", "true");
  ghost.inert = true;
  Object.assign(ghost.style, {
    position: "fixed", left: `${box.left}px`, top: `${box.top}px`, width: `${box.width}px`, height: `${box.height}px`,
    right: "auto", bottom: "auto", margin: "0", transform: "none", transition: "none", opacity: "1", zIndex: "90", pointerEvents: "none",
  });
  ghost.classList.add("shattering");
  document.body.appendChild(ghost);
  // keep scroll positions of scrolling areas (cloneNode doesn't copy them)
  const srcScroll = el.querySelectorAll("[data-keep-scroll]");
  ghost.querySelectorAll("[data-keep-scroll]").forEach((n, i) => (n.scrollTop = srcScroll[i]?.scrollTop ?? 0));
  onDone?.(); // the real panel can close right away; the ghost carries the animation

  // split text into falling pieces: letters, or words if there's a lot of text
  const walker = document.createTreeWalker(ghost, NodeFilter.SHOW_TEXT);
  const texts = [];
  while (walker.nextNode()) if (walker.currentNode.nodeValue.trim()) texts.push(walker.currentNode);
  const total = texts.reduce((n, t) => n + t.nodeValue.length, 0);
  const byWord = total > 650;
  for (const t of texts) {
    const frag = document.createDocumentFragment();
    const parts = byWord ? t.nodeValue.split(/(\s+)/) : [...t.nodeValue];
    for (const part of parts) {
      if (!part) continue;
      if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); continue; }
      const s = document.createElement("span");
      s.className = "fx";
      s.textContent = part;
      frag.appendChild(s);
    }
    t.parentNode.replaceChild(frag, t);
  }
  const pieces = [...ghost.querySelectorAll(".fx, svg, input")];
  const floor = box.height - 12;
  const bodies = [];
  for (const node of pieces) {
    const r = node.getBoundingClientRect();
    // skip pieces scrolled out of view inside the chat list
    if (r.bottom < box.top || r.top > box.bottom || r.width === 0) { node.style.visibility = "hidden"; continue; }
    if (node.tagName !== "INPUT") node.style.display = node.tagName === "svg" ? "block" : "inline-block";
    bodies.push({
      node, x: 0, y: 0, r: 0,
      left: r.left - box.left, right: r.right - box.left, bottom: r.bottom - box.top,
      vx: (Math.random() - 0.5) * 340, vy: -60 - Math.random() * 260, vr: (Math.random() - 0.5) * 620,
    });
  }

  let last = performance.now(), raf;
  const step = (now) => {
    const dt = Math.min(0.032, (now - last) / 1000);
    last = now;
    for (const b of bodies) {
      b.vy += 2600 * dt;
      b.x += b.vx * dt; b.y += b.vy * dt; b.r += b.vr * dt;
      if (b.bottom + b.y > floor) { b.y = floor - b.bottom; b.vy *= -0.3; b.vx *= 0.75; b.vr *= 0.6; }
      if (b.left + b.x < 8) { b.x = 8 - b.left; b.vx = Math.abs(b.vx) * 0.5; }
      if (b.right + b.x > box.width - 8) { b.x = box.width - 8 - b.right; b.vx = -Math.abs(b.vx) * 0.5; }
      b.node.style.transform = `translate(${b.x.toFixed(1)}px, ${b.y.toFixed(1)}px) rotate(${b.r.toFixed(1)}deg)`;
    }
    raf = requestAnimationFrame(step);
  };
  raf = requestAnimationFrame(step);
  setTimeout(() => ghost.classList.add("fading"), 720);
  setTimeout(() => ghost.classList.add("vanish"), 980);
  setTimeout(() => { cancelAnimationFrame(raf); ghost.remove(); }, 1450);
}
