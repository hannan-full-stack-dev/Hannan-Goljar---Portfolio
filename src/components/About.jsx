import React, { useEffect, useMemo, useRef, useState } from 'react';
import { SITE } from '../data/site.js';

const GROWTH_ITEMS = [
  { title: 'FOCUS', desc: 'Prioritizing efficiency and objective logic in every challenge.' },
  { title: 'GROWTH', desc: 'An explorer of systems, driven by curiosity and understanding.' },
  { title: 'CRAFT', desc: 'Constant discipline and drive to refine every aspect of my craft.' },
];

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/* গত ১২ মাসের নাম (আজকের মাসে শেষ) — আগে hard-coded ছিল */
function lastTwelveMonths() {
  const now = new Date();
  return Array.from({ length: 12 }, (_, i) => MONTH_NAMES[new Date(now.getFullYear(), now.getMonth() - (11 - i), 1).getMonth()]);
}

/* Seeded random → decorative graph প্রতিবার refresh এ বদলায় না */
function seededLevels(count, seed = 20260101) {
  let a = seed;
  const rand = () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const levels = [0, 0, 1, 0, 2, 0, 3, 4, 1, 0];
  return Array.from({ length: count }, () => levels[Math.floor(rand() * levels.length)]);
}

/* SITE.githubUsername দিলে আসল contribution data আনে; ব্যর্থ হলে decorative graph-ই থাকে */
function useGithubContributions(username) {
  const [data, setData] = useState(null);

  useEffect(() => {
    if (!username) return undefined;
    const ctrl = new AbortController();
    fetch(`https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error('bad response'))))
      .then((json) => {
        const days = Array.isArray(json.contributions) ? json.contributions : [];
        if (!days.length) return;
        const lead = new Date(days[0].date).getUTCDay(); // সপ্তাহের প্রথম কলাম align করতে
        const cells = [...Array(lead).fill(0), ...days.map((d) => d.level ?? 0)];
        while (cells.length % 7 !== 0) cells.push(0);
        const total = json.total ? Object.values(json.total)[0] : days.reduce((s, d) => s + (d.count || 0), 0);
        setData({ cells, total });
      })
      .catch(() => {});
    return () => ctrl.abort();
  }, [username]);

  return data;
}

export default function AboutMeBento() {
  const [locationActive, setLocationActive] = useState(false);
  const [activeGrowth, setActiveGrowth] = useState(1);
  const lastPointer = useRef('mouse');

  const months = useMemo(lastTwelveMonths, []);
  const decorative = useMemo(() => seededLevels(364), []);
  const live = useGithubContributions(SITE.githubUsername);
  const squares = live ? live.cells : decorative;

  // Location card: mouse এ hover, touch/keyboard এ tap/Enter দিয়ে toggle
  const toggleLocation = () => setLocationActive((v) => !v);
  const onLocationKey = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleLocation();
    }
  };

  return (
    <div className="bento-wrapper">
      <div className="bento-grid">
        {/* Card 1: Title */}
        <div className="bento-card title-card glass-card">
          <h2>About Me</h2>
        </div>

        {/* Card 2: Location */}
        <div
          className="bento-card location-card glass-card"
          role="button"
          tabIndex={0}
          aria-pressed={locationActive}
          aria-label={`${SITE.location.country} — tap to ${locationActive ? 'hide' : 'show'} ${SITE.location.city} photo`}
          onPointerDown={(e) => { lastPointer.current = e.pointerType; }}
          onPointerEnter={(e) => e.pointerType === 'mouse' && setLocationActive(true)}
          onPointerLeave={(e) => e.pointerType === 'mouse' && setLocationActive(false)}
          onClick={() => lastPointer.current !== 'mouse' && toggleLocation()}
          onKeyDown={onLocationKey}
          onBlur={() => setLocationActive(false)}
        >
          <div className="map-bg-wrapper">
            <div className="map-overlay" />
            <div className="radar-scanner" />
          </div>

          <div className="location-info">
            <h3>{SITE.location.country}</h3>
            <p className="coords">{SITE.location.coords}</p>
            <span className="gmt-badge">{SITE.location.gmt}</span>
          </div>
        </div>

        {/* Card 3: Bio (hover/tap এ Dhaka photo) */}
        <div className="bento-card main-text-card glass-card">
          <div className={`text-layer ${locationActive ? 'hidden' : 'visible'}`}>
            <p>
              I’m a Full Stack Developer with a strong foundation in modern web development, currently pursuing a Diploma in Computer Science &amp; Technology at Cumilla Government Polytechnic Institute. I’ve completed my frontend development journey and built a solid foundation in HTML5, CSS3, Bootstrap, Tailwind CSS, JavaScript, and React.js, while also completing the MERN stack and continuing to deepen my backend expertise.
            </p>
            <p>
              I enjoy turning ideas into clean, responsive, and scalable web applications, with a strong focus on user experience, performance, and maintainable code. Beyond MERN, I’m expanding my backend skills with PHP, Laravel, MySQL, and other technologies to become a more versatile full-stack developer.
            </p>
            <p>
              My long-term goal is to work on real-world products with leading national and international technology companies while building a strong presence in the global freelancing marketplace. I’m continuously learning, building projects, and improving my problem-solving skills to turn that goal into reality.
            </p>
          </div>

          <div className={`image-layer ${locationActive ? 'visible' : 'hidden'}`} aria-hidden={!locationActive}>
            <img src="/images/dhaka.webp" alt={`${SITE.location.city}, ${SITE.location.country}`} width="1200" height="644" loading="lazy" decoding="async" />
            <div className="img-overlay">
              <span>{SITE.location.city.toUpperCase()}, {SITE.location.country.toUpperCase()}</span>
            </div>
          </div>
        </div>

        {/* Card 4: Contribution graph */}
        <div className="bento-card graph-card glass-card">
          <div className="graph-months" aria-hidden="true">
            {months.map((m, i) => (
              <span key={`${m}-${i}`}>{m}</span>
            ))}
          </div>

          <div className="github-heatmap-container" role="img" aria-label="GitHub contribution activity graph">
            <div className="github-grid">
              {squares.map((lvl, i) => (
                <div key={i} className={`square lvl-${lvl}`} />
              ))}
            </div>
          </div>

          <div className="graph-footer">
            <span className="contrib-count">
              {live ? `${live.total.toLocaleString()} contributions in the last year` : 'Contribution activity'}
            </span>
            <div className="legend" aria-hidden="true">
              <span>Less</span>
              {[0, 1, 2, 3, 4].map((l) => (
                <div key={l} className={`square lvl-${l}`} />
              ))}
              <span>More</span>
            </div>
          </div>
        </div>

        {/* Card 5: Growth carousel — hover, tap, focus, সবভাবেই কাজ করে */}
        <div className="bento-card growth-card glass-card">
          <div className="growth-carousel-wrapper">
            <div className="growth-track" style={{ '--i': activeGrowth }}>
              {GROWTH_ITEMS.map((item, idx) => (
                <button
                  type="button"
                  key={item.title}
                  className={`growth-inner-card ${activeGrowth === idx ? 'active' : 'inactive'}`}
                  aria-pressed={activeGrowth === idx}
                  onPointerEnter={(e) => e.pointerType === 'mouse' && setActiveGrowth(idx)}
                  onClick={() => setActiveGrowth(idx)}
                  onFocus={() => setActiveGrowth(idx)}
                >
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
