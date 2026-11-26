import { useEffect, useRef } from "react";

/* ------------------------------------------------------------------
   AUTO LABEL RULES  —  shudhu ekhane edit korlei hobe
   Upor theke niche check hoy, prothom match ta-i kaj kore.
   selector = CSS selector, label = ring e ja dekhabe
------------------------------------------------------------------- */
const LABEL_RULES = [
  { selector: 'a[href*="github.com"]', label: "Code" },
  { selector: 'a[href^="mailto:"]', label: "Email" },
  { selector: 'a[href^="tel:"]', label: "Call" },
  { selector: 'a[href$=".pdf"], a[download]', label: "Download" },
  { selector: 'a[target="_blank"]', label: "Open" },

  // nijer class diye jog korte paro, jemon:
  // { selector: ".project-card", label: "View" },
  // { selector: ".live-demo-btn", label: "Live" },
];

const css = `
  :root {
    --hc-c1: #7c5cff;   /* main accent  */
    --hc-c2: #22d3ee;   /* second accent */
    --hc-dot: #ffffff;
    --hc-ring: 42px;
  }

  html.hc-active,
  html.hc-active * { cursor: none !important; }

  .hc-root {
    position: fixed;
    inset: 0;
    z-index: 2147483647;
    pointer-events: none;
    opacity: 0;
    transition: opacity .35s ease;
  }
  .hc-root.is-visible { opacity: 1; }

  .hc-glow, .hc-ring, .hc-dot {
    position: fixed;
    top: 0; left: 0;
    will-change: transform;
  }

  /* ---------- soft glow (kombano) ---------- */
  .hc-glow span {
    position: absolute;
    width: 150px; height: 150px;
    left: -75px; top: -75px;
    border-radius: 50%;
    background: radial-gradient(circle,
      color-mix(in srgb, var(--hc-c1) 12%, transparent) 0%,
      color-mix(in srgb, var(--hc-c2) 5%, transparent) 40%,
      transparent 70%);
    filter: blur(12px);
    transition: transform .5s cubic-bezier(.2,.8,.2,1), opacity .4s ease;
  }
  .hc-root.is-hover .hc-glow span { transform: scale(1.15); }
  .hc-root.is-down  .hc-glow span { transform: scale(.85); }
  .hc-root.is-text  .hc-glow span { opacity: .4; }

  /* ---------- ring ---------- */
  .hc-ring-inner {
    position: absolute;
    width: var(--hc-ring); height: var(--hc-ring);
    left: calc(var(--hc-ring) / -2);
    top: calc(var(--hc-ring) / -2);
    border-radius: 50%;
    display: grid;
    place-items: center;
    transition:
      width .45s cubic-bezier(.2,.9,.2,1),
      height .45s cubic-bezier(.2,.9,.2,1),
      left .45s cubic-bezier(.2,.9,.2,1),
      top .45s cubic-bezier(.2,.9,.2,1),
      border-radius .3s ease,
      background .3s ease,
      backdrop-filter .3s ease;
  }

  /* gradient border (ghure) */
  .hc-ring-inner::before {
    content: "";
    position: absolute; inset: 0;
    border-radius: inherit;
    padding: 1.5px;
    background: conic-gradient(from 0deg, var(--hc-c1), var(--hc-c2), var(--hc-c1));
    -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
    -webkit-mask-composite: xor;
            mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
            mask-composite: exclude;
    animation: hc-spin 5s linear infinite;
  }
  @keyframes hc-spin { to { transform: rotate(360deg); } }

  /* hover  (blur ekdom halka: 0.6px) */
  .hc-root.is-hover .hc-ring-inner {
    --hc-ring: 66px;
    background: color-mix(in srgb, var(--hc-c1) 8%, transparent);
    -webkit-backdrop-filter: blur(0.6px);
            backdrop-filter: blur(0.6px);
  }
  /* label thakle */
  .hc-root.has-label .hc-ring-inner { --hc-ring: 88px; }

  /* click */
  .hc-root.is-down .hc-ring-inner { --hc-ring: 30px; }
  .hc-root.is-down.is-hover .hc-ring-inner { --hc-ring: 54px; }
  .hc-root.is-down.has-label .hc-ring-inner { --hc-ring: 76px; }

  /* text input e i-beam */
  .hc-root.is-text .hc-ring-inner {
    --hc-ring: 30px;
    width: 2px; height: 30px;
    left: -1px; top: -15px;
    border-radius: 2px;
    background: linear-gradient(var(--hc-c1), var(--hc-c2));
  }
  .hc-root.is-text .hc-ring-inner::before { opacity: 0; }

  /* ---------- label ---------- */
  .hc-label {
    font: 600 12px/1 system-ui, -apple-system, "Segoe UI", sans-serif;
    letter-spacing: .04em;
    color: #fff;
    opacity: 0;
    transform: scale(.7);
    transition: opacity .25s ease, transform .35s cubic-bezier(.2,.9,.2,1);
    white-space: nowrap;
    text-shadow: 0 1px 8px rgba(0,0,0,.35);
  }
  .hc-root.has-label .hc-label { opacity: 1; transform: scale(1); }

  /* ---------- dot ---------- */
  .hc-dot span {
    position: absolute;
    width: 8px; height: 8px;
    left: -4px; top: -4px;
    border-radius: 50%;
    background: var(--hc-dot);
    box-shadow:
      0 0 0 1px color-mix(in srgb, var(--hc-c1) 60%, transparent),
      0 0 10px 1px color-mix(in srgb, var(--hc-c2) 45%, transparent);
    transition: transform .25s cubic-bezier(.2,.9,.2,1), opacity .2s ease;
  }
  .hc-root.is-hover .hc-dot span { transform: scale(.5); }
  .hc-root.has-label .hc-dot span { transform: scale(0); }
  .hc-root.is-down .hc-dot span { transform: scale(1.4); }
  .hc-root.is-text .hc-dot span { opacity: 0; }

  /* ---------- click ripple (choto ar halka) ---------- */
  .hc-ripple {
    position: fixed;
    width: 12px; height: 12px;
    margin: -6px 0 0 -6px;
    border-radius: 50%;
    border: 1px solid var(--hc-c2);
    animation: hc-ripple .5s cubic-bezier(.2,.8,.2,1) forwards;
  }
  @keyframes hc-ripple {
    from { transform: scale(1); opacity: .6; }
    to   { transform: scale(2.6); opacity: 0; }
  }

  @media (prefers-reduced-motion: reduce) {
    .hc-ring-inner::before { animation: none; }
    .hc-ripple { display: none; }
    .hc-ring-inner, .hc-glow span, .hc-dot span, .hc-label { transition: none; }
  }
`;

const INTERACTIVE =
  'a, button, [role="button"], summary, label, select, [data-cursor], [data-magnetic]';
const TEXT_FIELD =
  'input:not([type="button"]):not([type="submit"]):not([type="checkbox"]):not([type="radio"]):not([type="range"]), textarea, [contenteditable="true"]';

// element er jonno label khuje ber kore
function findLabel(t) {
  const manual = t.closest("[data-cursor]");
  if (manual) return manual.getAttribute("data-cursor");
  for (const rule of LABEL_RULES) {
    if (t.closest(rule.selector)) return rule.label;
  }
  return "";
}

export default function CustomCursor() {
  const rootRef = useRef(null);
  const glowRef = useRef(null);
  const ringRef = useRef(null);
  const dotRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine) return undefined;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = rootRef.current;
    const html = document.documentElement;
    html.classList.add("hc-active");

    const mouse = { x: -200, y: -200 };
    const ring = { x: -200, y: -200 };
    const glow = { x: -200, y: -200 };
    let magnet = null;
    let raf = 0;
    let first = true;

    const set = (el, x, y) => {
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };

    const onMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      set(dotRef.current, mouse.x, mouse.y);
      if (first) {
        ring.x = glow.x = mouse.x;
        ring.y = glow.y = mouse.y;
        first = false;
      }
      root.classList.add("is-visible");
    };

    const onOver = (e) => {
      const t = e.target;
      if (!(t instanceof Element)) return;

      const isText = !!t.closest(TEXT_FIELD);
      const label = isText ? "" : findLabel(t);
      const el = t.closest(INTERACTIVE);

      root.classList.toggle("is-text", isText);
      root.classList.toggle("is-hover", !isText && (!!el || !!label));
      root.classList.toggle("has-label", !!label);
      labelRef.current.textContent = label;

      const mag = t.closest("[data-magnetic]");
      magnet = mag || null;
    };

    const onDown = (e) => {
      root.classList.add("is-down");
      if (reduce) return;
      const r = document.createElement("span");
      r.className = "hc-ripple";
      r.style.left = e.clientX + "px";
      r.style.top = e.clientY + "px";
      root.appendChild(r);
      r.addEventListener("animationend", () => r.remove());
    };
    const onUp = () => root.classList.remove("is-down");
    const onLeave = () => root.classList.remove("is-visible");
    const onEnter = () => root.classList.add("is-visible");

    const tick = () => {
      let tx = mouse.x;
      let ty = mouse.y;

      if (magnet && !reduce) {
        const b = magnet.getBoundingClientRect();
        const cx = b.left + b.width / 2;
        const cy = b.top + b.height / 2;
        tx = cx + (mouse.x - cx) * 0.3;
        ty = cy + (mouse.y - cy) * 0.3;
      }

      const k = reduce ? 1 : 0.17;
      const g = reduce ? 1 : 0.08;
      ring.x += (tx - ring.x) * k;
      ring.y += (ty - ring.y) * k;
      glow.x += (mouse.x - glow.x) * g;
      glow.y += (mouse.y - glow.y) * g;

      set(ringRef.current, ring.x, ring.y);
      set(glowRef.current, glow.x, glow.y);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    html.addEventListener("mouseleave", onLeave);
    html.addEventListener("mouseenter", onEnter);

    return () => {
      cancelAnimationFrame(raf);
      html.classList.remove("hc-active");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      html.removeEventListener("mouseleave", onLeave);
      html.removeEventListener("mouseenter", onEnter);
    };
  }, []);

  return (
    <>
      <style>{css}</style>
      <div className="hc-root" ref={rootRef} aria-hidden="true">
        <div className="hc-glow" ref={glowRef}>
          <span />
        </div>
        <div className="hc-ring" ref={ringRef}>
          <div className="hc-ring-inner">
            <em className="hc-label" ref={labelRef} style={{ fontStyle: "normal" }} />
          </div>
        </div>
        <div className="hc-dot" ref={dotRef}>
          <span />
        </div>
      </div>
    </>
  );
}