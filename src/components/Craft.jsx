import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GLOBE_NODES, SKILL_CATEGORIES } from '../data/skills.jsx';

const DYNAMIC_WORDS = ['Full-Stack', 'Architectural', 'MERN & Laravel', 'Scalable Web', 'Production-Ready'];

export default function Craft() {
  const [wordIndex, setWordIndex] = useState(0);
  const [openCategoryId, setOpenCategoryId] = useState(null);

  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const nodeRefs = useRef([]);

  // Physics state — সবই ref, তাই React re-render ছাড়াই 60fps চলে
  const target = useRef({ rx: 0.2, ry: 0 });
  const current = useRef({ rx: 0.2, ry: 0 });
  const velocity = useRef({ x: 0, y: 0 });
  const dragging = useRef(false);
  const lastPointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const id = setInterval(() => setWordIndex((p) => (p + 1) % DYNAMIC_WORDS.length), 3200);
    return () => clearInterval(id);
  }, []);

  /* 3D GLOBE — canvas wireframe + DOM icon nodes (এখন ref দিয়ে সরাসরি update; আগে প্রতি frame এ setState হতো) */
  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return undefined;
    const ctx = canvas.getContext('2d');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let w = 0;
    let h = 0;
    let raf = 0;
    let running = false;
    let inView = true;
    let startTime = null;
    const FLY_MS = 1800;
    const friction = 0.94;
    const smoothness = 0.08;
    const latCount = 22;
    const lonCount = 36;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = wrap.clientWidth;
      h = wrap.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const render = (ts) => {
      if (startTime === null) startTime = ts;
      const progress = reduce ? 1 : Math.min((ts - startTime) / FLY_MS, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      const spread = 2.8 - 1.8 * ease;

      const cx = w / 2;
      const cy = h / 2;
      const radius = Math.min(w, h) * 0.44;
      ctx.clearRect(0, 0, w, h);

      if (!dragging.current) {
        target.current.ry += velocity.current.x;
        target.current.rx += velocity.current.y;
        velocity.current.x *= friction;
        velocity.current.y *= friction;
        if (!reduce) target.current.ry += 0.003; // idle rotation
      }
      current.current.rx += (target.current.rx - current.current.rx) * smoothness;
      current.current.ry += (target.current.ry - current.current.ry) * smoothness;
      const { rx, ry } = current.current;

      const project = (x, y, z) => {
        const x1 = x * Math.cos(ry) + z * Math.sin(ry);
        const z1 = -x * Math.sin(ry) + z * Math.cos(ry);
        const y2 = y * Math.cos(rx) - z1 * Math.sin(rx);
        const z2 = y * Math.sin(rx) + z1 * Math.cos(rx);
        const fov = 500;
        const scale = fov / (fov + z2 + radius * 1.1);
        return { sx: cx + x1 * scale, sy: cy + y2 * scale, z: z2, scale };
      };

      const grid = [];
      for (let i = 0; i <= latCount; i++) {
        const lat = -Math.PI / 2 + (Math.PI * i) / latCount;
        const row = [];
        for (let j = 0; j <= lonCount; j++) {
          const lon = (Math.PI * 2 * j) / lonCount;
          row.push(project(radius * Math.cos(lat) * Math.sin(lon), radius * Math.sin(lat), radius * Math.cos(lat) * Math.cos(lon)));
        }
        grid.push(row);
      }

      ctx.lineWidth = 0.85;
      ctx.strokeStyle = 'rgba(35, 65, 110, 0.42)';
      for (let i = 1; i < latCount; i++) {
        ctx.beginPath();
        for (let j = 0; j <= lonCount; j++) {
          const pt = grid[i][j];
          if (j === 0) ctx.moveTo(pt.sx, pt.sy); else ctx.lineTo(pt.sx, pt.sy);
        }
        ctx.stroke();
      }
      ctx.strokeStyle = 'rgba(30, 58, 100, 0.38)';
      for (let j = 0; j < lonCount; j++) {
        ctx.beginPath();
        for (let i = 0; i <= latCount; i++) {
          const pt = grid[i][j];
          if (i === 0) ctx.moveTo(pt.sx, pt.sy); else ctx.lineTo(pt.sx, pt.sy);
        }
        ctx.stroke();
      }
      ctx.strokeStyle = 'rgba(25, 48, 85, 0.28)';
      for (let i = 0; i < latCount; i++) {
        ctx.beginPath();
        for (let j = 0; j < lonCount; j++) {
          ctx.moveTo(grid[i][j].sx, grid[i][j].sy);
          ctx.lineTo(grid[i + 1][j + 1].sx, grid[i + 1][j + 1].sy);
        }
        ctx.stroke();
      }

      // Skill icons — DOM node গুলো সরাসরি update
      GLOBE_NODES.forEach((node, i) => {
        const el = nodeRefs.current[i];
        if (!el) return;
        const pt = project(
          radius * Math.cos(node.lat) * Math.sin(node.lon),
          radius * Math.sin(node.lat),
          radius * Math.cos(node.lat) * Math.cos(node.lon)
        );
        const sx = cx + (pt.sx - cx) * spread;
        const sy = cy + (pt.sy - cy) * spread;
        const fg = pt.z < 0;
        const baseOpacity = fg ? Math.max(0.55, 1 - (pt.z + radius * 0.8) / (radius * 1.6)) : 0.25;
        el.style.transform = `translate3d(${sx}px, ${sy}px, 0) scale(${Math.max(0.8, pt.scale * 1.2)})`;
        el.style.opacity = String(baseOpacity * ease);
        el.style.pointerEvents = fg ? 'auto' : 'none';
        el.classList.toggle('fg', fg);
        el.classList.toggle('bg', !fg);
      });

      if (running) raf = requestAnimationFrame(render);
    };

    const start = () => {
      if (running || !inView || document.hidden) return;
      running = true;
      raf = requestAnimationFrame(render);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    resize();
    const ro = new ResizeObserver(() => {
      resize();
      if (!running) raf = requestAnimationFrame(render); // থেমে থাকলেও একবার redraw
    });
    ro.observe(wrap);

    // screen এর বাইরে বা tab hidden হলে animation থামে (battery/CPU বাঁচে)
    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView) start(); else stop();
    });
    io.observe(wrap);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener('visibilitychange', onVis);
    start();

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  /* Pointer drag — mouse + touch দুটোতেই; vertical swipe এ page scroll হয় (touch-action: pan-y) */
  const onPointerDown = (e) => {
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* ignore */ }
    dragging.current = true;
    lastPointer.current = { x: e.clientX, y: e.clientY };
    velocity.current = { x: 0, y: 0 };
  };
  const onPointerMove = (e) => {
    if (!dragging.current) return;
    const k = 0.007;
    const vx = (e.clientX - lastPointer.current.x) * k;
    const vy = (e.clientY - lastPointer.current.y) * k;
    velocity.current = { x: vx, y: vy };
    target.current.ry += vx;
    target.current.rx += vy;
    lastPointer.current = { x: e.clientX, y: e.clientY };
  };
  const onPointerUp = (e) => {
    if (!dragging.current) return;
    dragging.current = false;
    try { e.currentTarget.releasePointerCapture(e.pointerId); } catch { /* ignore */ }
  };

  return (
    <div className="aura-craft-container">
      <div className="aura-craft-header">
        <h1 className="aura-hero-title">
          <span className="static-technical">Engineering</span>
          <span className="dynamic-word-wrapper" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.span
                key={DYNAMIC_WORDS[wordIndex]}
                initial={{ opacity: 0, y: 16, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -16, filter: 'blur(6px)' }}
                transition={{ duration: 0.38 }}
                className="dynamic-serif-text"
              >
                {DYNAMIC_WORDS[wordIndex]}
              </motion.span>
            </AnimatePresence>
          </span>
        </h1>

        <p className="aura-hero-subtitle">
          From responsive UIs to robust backend architectures: explore the tools and technologies I use to transform complex business requirements into production-ready software.
        </p>
      </div>

      {/* 3D GLOBE */}
      <div className="aura-globe-glass-card">
        <div className="aura-globe-wrapper" ref={wrapRef}>
          <canvas
            ref={canvasRef}
            className="aura-3d-canvas"
            aria-hidden="true"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
          />

          <div className="globe-nodes-layer" aria-hidden="true">
            {GLOBE_NODES.map((node, i) => (
              <div
                key={node.id}
                ref={(el) => (nodeRefs.current[i] = el)}
                className="pure-logo-node bg"
                style={{ opacity: 0 }}
                title={node.name}
              >
                <node.Icon className="node-pure-svg" style={{ color: node.color }} />
              </div>
            ))}
          </div>
        </div>

        <div className="drag-rotate-container">
          <div className="drag-rotate-badge">
            <span className="drag-icon" aria-hidden="true">🔮</span>
            <span className="hint-mouse">Drag to rotate</span>
            <span className="hint-touch">Swipe to rotate</span>
          </div>
        </div>
      </div>

      {/* SKILLS BY CATEGORY */}
      <div className="aura-accordion-section">
        <h2 className="accordion-heading">Explore My Skills by Category</h2>

        <div className="accordion-grid">
          {SKILL_CATEGORIES.map((cat) => {
            const isOpen = openCategoryId === cat.id;
            const panelId = `panel-${cat.id}`;
            return (
              <div key={cat.id} className={`accordion-card-wrapper ${isOpen ? 'active' : ''}`}>
                <button
                  type="button"
                  className="accordion-card-header"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenCategoryId((prev) => (prev === cat.id ? null : cat.id))}
                >
                  <span className="category-title-group">
                    <span className="blue-accent-bar" aria-hidden="true" />
                    <span className="card-title">{cat.title}</span>
                  </span>
                  <span className="card-meta">
                    <span className="count-badge">{cat.skills.length} skills</span>
                    <span className="chevron-icon" aria-hidden="true">{isOpen ? '▲' : '▼'}</span>
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                      className="accordion-content-wrapper"
                    >
                      <div className="accordion-content-inner">
                        <ul className="skills-chip-container">
                          {cat.skills.map((skill) => (
                            <li key={skill.id} className="simple-skill-chip">
                              <skill.Icon className="chip-skill-icon" style={{ color: skill.color }} aria-hidden="true" />
                              {skill.name}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
