import { useEffect, useState } from 'react';
import { SIDEBAR_LINKS } from '../data/socials.jsx';
import { EXPERIENCE } from '../data/site.js';

function useClock() {
  const [time, setTime] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(time.getHours())} : ${pad(time.getMinutes())} : ${pad(time.getSeconds())}`;
}

/* PDF link e click korle download na hoye browser er viewer e inline khulbe */
function openLink(e, url) {
  if (!url.toLowerCase().endsWith('.pdf')) return; // PDF na hole normal link

  e.preventDefault();

  // click er shathe shathe tab khulte hobe, nahole popup block hoy
  const win = window.open('', '_blank');
  if (!win) {
    window.location.href = url; // popup block hole same tab e
    return;
  }

  fetch(url)
    .then((res) => {
      const type = res.headers.get('content-type') || '';
      // file na paile server home page (HTML) pathay — shetar jonno check
      if (!res.ok || !type.includes('pdf')) throw new Error('Not a PDF');
      return res.blob();
    })
    .then((blob) => {
      const pdf = new Blob([blob], { type: 'application/pdf' });
      win.location.href = URL.createObjectURL(pdf);
    })
    .catch(() => {
      win.location.href = url; // fail korle normal link
    });
}

export default function ExperienceSection() {
  const clock = useClock();

  return (
    <section className="exp-section" aria-label="Experience and contact links">
      {/* 3D Flip contact sidebar (mobile এ row হয়ে যায়) */}
      <div className="contact-sidebar">
        {SIDEBAR_LINKS.map(({ key, label, letter, Icon, color, url }) => (
          <a
            key={key}
            href={url}
            target={url.startsWith('mailto:') ? undefined : '_blank'}
            rel="noreferrer noopener"
            onClick={(e) => openLink(e, url)}
            className="flip-card"
            data-tooltip={label}
            aria-label={label}
          >
            <div className="flip-card-inner">
              <div className="flip-card-front" aria-hidden="true">{letter}</div>
              <div className="flip-card-back" aria-hidden="true">
                <Icon style={{ color }} />
              </div>
            </div>
          </a>
        ))}
      </div>

      <div className="exp-main">
        <div className="experiences-card">
          <div className="top-circle">
            <span className="inner-dot" />
          </div>
          <h2 className="section-title">Experience &amp; Training</h2>
          <div className="card-divider" />

          <ol className="exp-timeline">
            {EXPERIENCE.map((item) => (
              <li key={item.id} className={`exp-item${item.current ? ' is-current' : ''}`}>
                <span className="exp-marker" aria-hidden="true" />
                <div className="exp-body">
                  <span className="exp-period">
                    {item.period}
                    {item.current && <em className="exp-now">Now</em>}
                  </span>
                  <h3 className="exp-title">{item.title}</h3>
                  <p className="exp-place">{item.place}</p>
                  <p className="exp-text">{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="bottom-row">
          <div className="status-box">
            <div className="status-item">
              <div className="status-header">
                <span className="dot red" aria-hidden="true" />
                <span className="status-label">REFINING CRAFT</span>
              </div>
              <div className="status-text">Full Stack Development</div>
            </div>

            <div className="status-divider" aria-hidden="true" />

            <div className="status-item">
              <div className="status-header">
                <span className="dot green" aria-hidden="true" />
                <span className="status-label">OPEN TO</span>
              </div>
              <div className="status-text">Freelance Projects &amp; Collaborations</div>
            </div>
          </div>

          <div className="clock-box" role="timer" aria-label="Your local time">
            <span className="digital-time">{clock}</span>
          </div>

          <div className="cmd-box" aria-hidden="true">⌘ K</div>
        </div>
      </div>
    </section>
  );
}
