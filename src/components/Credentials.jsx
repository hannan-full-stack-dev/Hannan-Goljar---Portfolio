import React, { useState, useRef, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { credentialsData, skillNodes } from '../data/credentials.js';
import { lockScroll, unlockScroll } from '../lib/scroll.js';

/* Content Animation Variants (শুধু image আর text এর জন্য) */
const contentVariants = {
  enter: (dir) => ({ x: dir > 0 ? 50 : -50, opacity: 0, filter: 'blur(4px)' }),
  center: { x: 0, opacity: 1, filter: 'blur(0px)', transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] } },
  exit: (dir) => ({ x: dir > 0 ? -50 : 50, opacity: 0, filter: 'blur(4px)', transition: { duration: 0.25, ease: [0.7, 0, 0.84, 0] } }),
};

const FILTERS = [
  { id: 'all', label: 'All Records' },
  { id: 'academic', label: 'Academic' },
  { id: 'professional', label: 'Professional' },
];

function SeamlessBackground() {
  return (
    <div className="aura-seamless-bg" aria-hidden="true">
      <div className="bg-grid-pattern" />
      <svg className="aura-orbital-svg" viewBox="0 0 1000 1000" fill="none">
        <circle cx="500" cy="350" r="300" stroke="rgba(59, 130, 246, 0.1)" strokeWidth="1" strokeDasharray="10 10" />
        <circle cx="500" cy="350" r="480" stroke="rgba(147, 51, 234, 0.08)" strokeWidth="1" />
      </svg>
    </div>
  );
}

/* Certificate এর image না থাকলে এই placeholder দেখায় (data/credentials.js এ image দিলে আসল ছবি আসবে) */
function CertVisual({ cert, className }) {
  const [failed, setFailed] = useState(false);
  if (cert.image && !failed) {
    return <img src={cert.image} alt={cert.title} className={className} loading="lazy" decoding="async" onError={() => setFailed(true)} />;
  }
  return (
    <div className={`${className} cert-placeholder`} role="img" aria-label={`${cert.title} — document preview`}>
      <svg viewBox="0 0 64 64" width="56" height="56" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="32" cy="26" r="13" />
        <path d="M24 37l-4 18 12-6 12 6-4-18" />
        <path d="M27 26l4 4 7-8" />
      </svg>
      <strong>{cert.title}</strong>
      <span>{cert.issuer}</span>
      <em>{cert.date}</em>
    </div>
  );
}

/* 3D glare tilt card (image animate হয়, card static) */
function Interactive3DCard({ cert, onInspect, direction }) {
  const cardRef = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-150, 150], [12, -12]), { stiffness: 300, damping: 25 });
  const rotateY = useSpring(useTransform(x, [-150, 150], [-12, 12]), { stiffness: 300, damping: 25 });
  const glareX = useTransform(x, [-150, 150], [0, 100]);
  const glareY = useTransform(y, [-150, 150], [0, 100]);
  const glareBg = useTransform(
    [glareX, glareY],
    ([gx, gy]) => `radial-gradient(circle at ${gx}% ${gy}%, rgba(255,255,255,0.22) 0%, transparent 65%)`
  );

  const handleMouseMove = (e) => {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    x.set(e.clientX - (rect.left + rect.width / 2));
    y.set(e.clientY - (rect.top + rect.height / 2));
  };
  const handleLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      ref={cardRef}
      className="cert-card-3d"
      style={{ rotateX, rotateY, perspective: 1200 }}
      onPointerMove={handleMouseMove}
      onPointerLeave={handleLeave}
      onClick={onInspect}
      whileHover={{ scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      role="button"
      tabIndex={0}
      aria-label={`Inspect ${cert.title}`}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onInspect())}
    >
      <div className="cert-badge-glow">{cert.badge}</div>
      <motion.div className="card-glare-overlay" style={{ background: glareBg }} />

      <AnimatePresence custom={direction} mode="wait">
        <motion.div
          key={cert.id}
          custom={direction}
          variants={contentVariants}
          initial="enter"
          animate="center"
          exit="exit"
          className="cert-visual-wrap"
        >
          <CertVisual cert={cert} className="cert-img" />
        </motion.div>
      </AnimatePresence>

      <div className="cert-hover-hint">
        <span>Inspect Document</span>
      </div>
    </motion.div>
  );
}

/* Certificate er text block (live + hidden sizer duto jayga tei same markup) */
function CertText({ cert }) {
  return (
    <>
      <div className="tags-container">
        {cert.tags.map((tag) => (
          <span key={tag} className="shimmer-tag">{tag}</span>
        ))}
      </div>
      <h2 className="cert-title">{cert.title}</h2>
      <p className="cert-issuer">
        {cert.issuer} — <span className="cert-date">{cert.date}</span>
      </p>
      <p className="cert-desc">{cert.description}</p>
    </>
  );
}

function AmbientBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const count = width < 640 ? 18 : 35;
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 2 + 0.5,
      vx: (Math.random() - 0.5) * 0.2,
      vy: (Math.random() - 0.5) * 0.2,
      alpha: Math.random() * 0.4 + 0.1,
    }));

    const render = (step) => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        if (step) {
          p.x += p.vx; p.y += p.vy;
          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = 0;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(59, 130, 246, ${p.alpha})`;
        ctx.fill();
      }
    };
    const loop = () => { render(true); raf = requestAnimationFrame(loop); };

    if (reduce) render(false);
    else raf = requestAnimationFrame(loop);

    const onVis = () => {
      if (reduce) return;
      cancelAnimationFrame(raf);
      if (!document.hidden) raf = requestAnimationFrame(loop);
    };
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVis);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  return <canvas ref={canvasRef} className="ambient-canvas" aria-hidden="true" />;
}

/* আগে এটা fake "SHA-256 verified / 100% validated" দেখাত — এখন শুধু সত্যি তথ্য print করে */
function RecordTerminal({ activeCert }) {
  const idleLines = ['> credential_record.sh', '> select a record, then press "View Record"'];
  const [logs, setLogs] = useState(idleLines);
  const [busy, setBusy] = useState(false);
  const timers = useRef([]);

  const clear = () => { timers.current.forEach(clearTimeout); timers.current = []; };
  useEffect(() => clear, []);
  // অন্য credential select করলে terminal reset
  useEffect(() => { clear(); setBusy(false); setLogs(idleLines); }, [activeCert.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const run = () => {
    if (busy) return;
    clear();
    setBusy(true);
    const lines = [
      `OPENING RECORD #${activeCert.id}...`,
      `TITLE   : ${activeCert.title}`,
      `ISSUER  : ${activeCert.issuer}`,
      `PERIOD  : ${activeCert.date}`,
      `STATUS  : ${activeCert.badge}`,
    ];
    setLogs([lines[0]]);
    lines.slice(1).forEach((line, i) => {
      timers.current.push(setTimeout(() => {
        setLogs((prev) => [...prev, line]);
        if (i === lines.length - 2) setBusy(false);
      }, 350 * (i + 1)));
    });
  };

  return (
    <div className="terminal-audit-box">
      <div className="terminal-bar">
        <div className="terminal-dots" aria-hidden="true">
          <span className="dot red" />
          <span className="dot yellow" />
          <span className="dot green" />
        </div>
        <span className="terminal-title">credential_record.sh</span>
        <button type="button" className="run-audit-btn" onClick={run} disabled={busy}>
          {busy ? 'Loading...' : 'View Record'}
        </button>
      </div>
      <div className="terminal-body" aria-live="polite">
        {logs.map((log, i) => (
          <p key={`${i}-${log}`} className="terminal-line">
            <span className="term-prefix">&gt;</span> {log.replace(/^> /, '')}
          </p>
        ))}
      </div>
    </div>
  );
}

function CertModal({ cert, onClose }) {
  useEffect(() => {
    const previouslyFocused = document.activeElement;
    lockScroll();
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      unlockScroll();
      previouslyFocused?.focus?.();
    };
  }, [onClose]);

  // createPortal → modal সবসময় viewport এর সাথে fixed থাকে (আগে page-transition এর ভেতরে আটকে যেত)
  return createPortal(
    <motion.div className="modal-backdrop-blur" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div
        className="hologram-modal-card"
        role="dialog"
        aria-modal="true"
        aria-label={cert.title}
        data-lenis-prevent
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.92, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close dialog" autoFocus>&times;</button>
        <div className="modal-top">
          <h2>{cert.title}</h2>
          <p>{cert.issuer} — {cert.date}</p>
        </div>
        <div className="modal-img-wrapper">
          <CertVisual cert={cert} className="modal-cert-visual" />
        </div>
      </motion.div>
    </motion.div>,
    document.body
  );
}

export default function Credentials({ navigate }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [modalCert, setModalCert] = useState(null);

  const count = (cat) => (cat === 'all' ? credentialsData.length : credentialsData.filter((c) => c.category === cat).length);
  const filteredData = credentialsData.filter((c) => activeFilter === 'all' || c.category === activeFilter);

  const safeIndex = currentIndex >= filteredData.length ? 0 : currentIndex;
  const currentCert = filteredData[safeIndex] || credentialsData[0];
  const closeModal = useCallback(() => setModalCert(null), []);

  const handleNext = () => { setDirection(1); setCurrentIndex((p) => (p + 1) % filteredData.length); };
  const handlePrev = () => { setDirection(-1); setCurrentIndex((p) => (p - 1 + filteredData.length) % filteredData.length); };

  const goto = (id) => (e) => { e.preventDefault(); navigate?.(id); };

  return (
    <section className="credentials-deck-section" aria-label="Credentials">
      <AmbientBackground />
      <SeamlessBackground />
      <div className="aurora-spot spot-blue" aria-hidden="true" />
      <div className="aurora-spot spot-purple" aria-hidden="true" />

      {/* RECORD SUMMARY BAR (আগে fake "security clearance" লেখা ছিল) */}
      <div className="system-clearance-bar">
        <span className="status-indicator">
          <span className="status-ping" aria-hidden="true" />
          RECORDS: {count('all')}
        </span>
        <span className="clearance-divider" aria-hidden="true">/</span>
        <span className="clearance-text">ACADEMIC: {count('academic')}</span>
        <span className="clearance-divider" aria-hidden="true">/</span>
        <span className="clearance-text">PROFESSIONAL: {count('professional')}</span>
      </div>

      <div className="deck-header-wrapper">
        <h1 className="deck-main-title">My <span>Credentials</span></h1>
        <p className="deck-subtitle">
          Academic records, software engineering milestones, and full-stack development training.
        </p>

        <div className="segmented-filter-bar" role="tablist" aria-label="Filter credentials">
          {FILTERS.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`segmented-tab ${isActive ? 'active' : ''}`}
                onClick={() => { setActiveFilter(tab.id); setCurrentIndex(0); }}
              >
                {isActive && (
                  <motion.div layoutId="segmentedTabActive" className="segmented-active-pill" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />
                )}
                <span className="tab-text">{tab.label}</span>
                <span className="tab-count">{count(tab.id)}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="deck-content-container">
        <div className="deck-card-grid">
          <Interactive3DCard cert={currentCert} onInspect={() => setModalCert(currentCert)} direction={direction} />

          <div className="glass-info-card">
            {/* Sob certificate er text ekshathe invisible render hoy → card er height shobcheye boro text er soman fixed thake,
                slide korle size lafay na */}
            <div className="cert-stage">
              {credentialsData.map((cert) => (
                <div key={cert.id} className="cert-sizer-item" aria-hidden="true">
                  <CertText cert={cert} />
                </div>
              ))}
              <div className="cert-stage-live">
                <AnimatePresence custom={direction} mode="wait">
                  <motion.div key={currentCert.id} custom={direction} variants={contentVariants} initial="enter" animate="center" exit="exit">
                    <CertText cert={currentCert} />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <div className="deck-controls-footer">
              <div className="nav-group">
                <button type="button" className="nav-btn" onClick={handlePrev} aria-label="Previous credential">←</button>
                <button type="button" className="nav-btn" onClick={handleNext} aria-label="Next credential">→</button>
                <div className="dots-indicator">
                  {filteredData.map((c, idx) => (
                    <button
                      key={c.id}
                      type="button"
                      aria-label={`Show credential ${idx + 1}`}
                      aria-current={idx === safeIndex}
                      className={`dot ${idx === safeIndex ? 'active' : ''}`}
                      onClick={() => { setDirection(idx > safeIndex ? 1 : -1); setCurrentIndex(idx); }}
                    />
                  ))}
                </div>
              </div>

              <button type="button" className="btn-glow-inspect" onClick={() => setModalCert(currentCert)}>
                Inspect Cert
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="bottom-infrastructure-wrapper">
        <div className="infra-grid">
          <div>
            <div className="section-label-aura">// RECORD DETAILS</div>
            <RecordTerminal activeCert={currentCert} />
          </div>

          <div>
            <div className="section-label-aura">// CORE SKILL AREAS</div>
            <div className="skills-node-grid">
              {skillNodes.map((node) => (
                <div key={node.name} className="skill-node-card">
                  <div className="node-top">
                    <span className="node-domain">{node.domain}</span>
                    <span className="node-level">{node.level}</span>
                  </div>
                  <h3 className="node-name">{node.name}</h3>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="border-beam-cta-container">
        <div className="cta-inner-card">
          <div className="cta-left-info">
            <span className="verif-tag">● CREDENTIAL ENQUIRIES</span>
            <h3>Need official credential verification?</h3>
            <p>Request direct academic transcripts or verified technical reference documentation.</p>
          </div>
          <div className="cta-action-group">
            <a href="#contact" className="aura-btn-primary" onClick={goto('contact')}>Get in Touch</a>
            <a href="#projects" className="aura-btn-ghost" onClick={goto('projects')}>View Projects</a>
          </div>
        </div>
      </div>

      <AnimatePresence>{modalCert && <CertModal cert={modalCert} onClose={closeModal} />}</AnimatePresence>
    </section>
  );
}
