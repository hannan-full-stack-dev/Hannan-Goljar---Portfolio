import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { SITE } from '../data/site.js';

const LINKS = [
  { id: 'projects', label: 'Projects' },
  { id: 'credentials', label: 'Credentials' },
  { id: 'craft', label: 'Craft' },
  { id: 'contact', label: 'Contact' },
];

const HomeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    <polyline points="9 22 9 12 15 12 15 22" />
  </svg>
);

export default function Nav({ page, navigate }) {
  const [dot, setDot] = useState({ left: 0, opacity: 0 });
  const [open, setOpen] = useState(false);
  const itemRefs = useRef({});
  const navRef = useRef(null);

  const go = (id) => (e) => {
    e.preventDefault();
    setOpen(false);
    navigate(id);
  };

  // Active dot এর position — resize ও font load হলেও আবার হিসাব হয়
  const measure = useCallback(() => {
    const el = itemRefs.current[page];
    if (!el || !el.offsetWidth) {
      setDot((d) => ({ ...d, opacity: 0 }));
      return;
    }
    setDot({ left: el.offsetLeft + el.offsetWidth / 2, opacity: 1 });
  }, [page]);

  useLayoutEffect(measure, [measure]);

  useEffect(() => {
    window.addEventListener('resize', measure);
    document.fonts?.ready.then(measure);
    return () => window.removeEventListener('resize', measure);
  }, [measure]);

  // Mobile menu: page বদলালে, Esc চাপলে, বাইরে click করলে, বড় screen এ গেলে বন্ধ
  useEffect(() => setOpen(false), [page]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    const onDown = (e) => {
      if (navRef.current && (!navRef.current.contains(e.target) || e.target === navRef.current)) setOpen(false);
    };
    const mq = window.matchMedia('(min-width: 721px)');
    const onMq = () => mq.matches && setOpen(false);
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    mq.addEventListener('change', onMq);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onDown);
      mq.removeEventListener('change', onMq);
    };
  }, [open]);

  const linkProps = (id) => ({
    href: `#${id}`,
    onClick: go(id),
    'aria-current': page === id ? 'page' : undefined,
    className: `nav-item${page === id ? ' active' : ''}`,
  });

  return (
    <nav className={`site-nav${open ? ' is-open' : ''}`} aria-label="Primary" ref={navRef}>
      <div className="nav-inner">
        <a href="#home" className="logo" onClick={go('home')} aria-label={`${SITE.name} — home`}>
          {SITE.name}
        </a>

        {/* Desktop links */}
        <div className="nav-links">
          <a {...linkProps('home')} ref={(el) => (itemRefs.current.home = el)} aria-label="Home">
            <HomeIcon />
          </a>
          {LINKS.map(({ id, label }) => (
            <a key={id} {...linkProps(id)} ref={(el) => (itemRefs.current[id] = el)}>
              {label}
            </a>
          ))}
          <span className="nav-active-dot" style={{ left: dot.left, opacity: dot.opacity }} aria-hidden="true" />
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          className="nav-toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="nav-toggle-bars" aria-hidden="true" />
        </button>
      </div>

      {/* Mobile dropdown */}
      <div id="mobile-menu" className="nav-menu" hidden={!open}>
        <a {...linkProps('home')}>
          <HomeIcon /> Home
        </a>
        {LINKS.map(({ id, label }) => (
          <a key={id} {...linkProps(id)}>
            {label}
          </a>
        ))}
      </div>
    </nav>
  );
}
