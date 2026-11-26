import { SITE } from '../data/site.js';

const POINTS = [
  'I build modern, responsive web applications from idea to deployment — with clean, scalable code.',
  'I turn business ideas into fast, user-friendly digital experiences using modern frontend and backend technologies.',
  'Open to freelance projects and long-term collaborations, with a focus on quality, communication, and reliable delivery.',
];

export default function Hero() {
  return (
    <section className="hero" aria-label="Introduction">
      <div className="hero-left">
        <img
          src="/images/profile.webp"
          alt={SITE.name}
          className="avatar"
          width="120"
          height="130"
          fetchpriority="high"
          decoding="async"
        />
        <div className="hero-info">
          <h1>{SITE.name}</h1>
          <div className="role">{SITE.role}</div>
        </div>
      </div>

      <div className="hero-divider" aria-hidden="true" />

      <div className="hero-right">
        <ul className="hero-points">
          {POINTS.map((text) => (
            <li key={text}>
              <span className="dot blue" aria-hidden="true" />
              <span>{text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
