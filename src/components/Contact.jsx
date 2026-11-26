import React, { useState, useEffect, useRef } from 'react';
import { SITE } from '../data/site.js';
import { CONTACT_LINKS } from '../data/socials.jsx';

const EMAIL = SITE.email;

const SERVICES = ['Full-stack web app', 'Frontend / UI', 'API & database', 'Full-time / contract'];
const BUDGETS = ['< $1k', '$1k – $3k', '$3k – $5k', '$5k+'];
const TIMES = ['ASAP', '1 – 2 months', 'Flexible'];

const STEPS = [
  ['You send the brief', 'Goals, scope and rough timeline.'],
  ['I reply in 24h', 'Questions, ideas and a rough estimate.'],
  ['We start building', 'Short milestones, regular updates.'],
];

// Card with mouse-follow spotlight
function Card({ className = '', children }) {
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  return (
    <div className={`ct-card ${className}`} onPointerMove={move}>
      {children}
    </div>
  );
}

function Chips({ options, value, onChange }) {
  return (
    <div className="ct-chips">
      {options.map((o) => (
        <button
          key={o}
          type="button"
          className="ct-chip"
          aria-pressed={value === o}
          onClick={() => onChange(o)}
        >
          {o}
        </button>
      ))}
    </div>
  );
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [service, setService] = useState(SERVICES[0]);
  const [budget, setBudget] = useState(BUDGETS[1]);
  const [time, setTime] = useState(TIMES[1]);
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [toast, setToast] = useState('');
  const [clock, setClock] = useState('--:--');

  // Live Dhaka clock
  useEffect(() => {
    const tick = () =>
      setClock(
        new Date().toLocaleTimeString('en-GB', {
          timeZone: SITE.location.timeZone,
          hour: '2-digit',
          minute: '2-digit',
        })
      );
    tick();
    const id = setInterval(tick, 20000);
    return () => clearInterval(id);
  }, []);

  const toastTimer = useRef(0);
  useEffect(() => () => clearTimeout(toastTimer.current), []);
  const showToast = (t) => {
    setToast(t);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(''), 2400);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      showToast('Email copied ✓');
    } catch {
      showToast('Press Ctrl+C to copy');
    }
  };

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const [sentVia, setSentVia] = useState('mailto');

  const onSubmit = async (e) => {
    e.preventDefault();
    const bad = {
      name: !form.name.trim(),
      email: !/^\S+@\S+\.\S+$/.test(form.email.trim()),
      message: !form.message.trim(),
    };
    setErrors(bad);
    if (Object.values(bad).some(Boolean)) return showToast('Please fill the highlighted fields');

    setSending(true);
    const summary = { name: form.name, email: form.email, service, budget, timeline: time, message: form.message };

    // 1) SITE.formEndpoint (Formspree ইত্যাদি) থাকলে সরাসরি inbox এ যায়
    if (SITE.formEndpoint) {
      try {
        const res = await fetch(SITE.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(summary),
        });
        if (!res.ok) throw new Error('Request failed');
        setSentVia('endpoint');
        setSending(false);
        setDone(true);
        return undefined;
      } catch {
        showToast('Could not send — opening your email app instead');
      }
    }

    // 2) fallback: visitor এর email app খোলে
    const body =
      `Name: ${form.name}\nEmail: ${form.email}\nService: ${service}\n` +
      `Budget: ${budget}\nTimeline: ${time}\n\n${form.message}`;
    setTimeout(() => {
      window.location.href =
        `mailto:${EMAIL}?subject=${encodeURIComponent('Project inquiry from ' + form.name)}` +
        `&body=${encodeURIComponent(body)}`;
      setSentVia('mailto');
      setSending(false);
      setDone(true);
    }, 500);
    return undefined;
  };

  const reset = () => {
    setForm({ name: '', email: '', message: '' });
    setErrors({});
    setDone(false);
  };

  return (
    <section className="ct-root">
      <div className="ct-wrap">
        {/* Hero */}
        <header className="ct-rv">
          <span className="ct-badge ct-mono">
            <i className="ct-dot" />
            Available for new projects
          </span>
          <h1>
            Let’s build something
            <br />
            <span className="ct-grad">people remember.</span>
          </h1>
          <p className="ct-lead">
            Full-stack products, clean APIs and fast interfaces — from idea to deployment. Tell me what you’re
            building and I’ll reply with a clear plan, not a template.
          </p>
          <div className="ct-stats">
            <div className="ct-stat">⚡ Reply within <b>24 hours</b></div>
            <div className="ct-stat">🌍 Working with <b>clients worldwide</b></div>
            <div className="ct-stat">🤝 <b>Free project consultation</b></div>
          </div>
        </header>

        <div className="ct-grid">
          {/* Left column */}
          <aside className="ct-stack ct-rv ct-d1">
            <Card>
              <span className="ct-label ct-mono">Direct email</span>
              <div className="ct-email">
                <a className="ct-mono" href={`mailto:${EMAIL}`}>{EMAIL}</a>
                <button type="button" className="ct-btn-s ct-mono" onClick={copyEmail}>Copy</button>
              </div>
            </Card>

            <div className="ct-two">
              <Card>
                <span className="ct-label ct-mono">Local time · {SITE.location.city}</span>
                <div className="ct-big ct-mono">{clock}</div>
                <div className="ct-sub">{SITE.location.gmt.replace('GMT+', 'GMT +')}</div>
              </Card>
              <Card>
                <span className="ct-label ct-mono">Status</span>
                <div className="ct-big" style={{ color: 'var(--a)' }}>Open</div>
                <div className="ct-sub">Freelance &amp; contract</div>
              </Card>
            </div>

            <Card>
              <span className="ct-label ct-mono">What happens next</span>
              <ol className="ct-steps">
                {STEPS.map(([title, text], i) => (
                  <li key={title}>
                    <span className="ct-n ct-mono">{i + 1}</span>
                    <div><b>{title}</b>{text}</div>
                  </li>
                ))}
              </ol>
            </Card>

            <Card>
              <span className="ct-label ct-mono">Connect elsewhere</span>
              <div className="ct-soc">
                {CONTACT_LINKS.map(({ key, label, Icon, url }) => (
                  <a key={key} href={url} target="_blank" rel="noreferrer noopener" aria-label={label}>
                    <Icon aria-hidden="true" />
                    {label}
                    <span className="ct-arrow" aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            </Card>
          </aside>

          {/* Form */}
          <Card className="ct-form ct-rv ct-d2">
            {done ? (
              <div className="ct-done ct-show">
                <div className="ct-tick">✓</div>
                <h2 style={{ margin: '0 0 8px' }}>{sentVia === 'endpoint' ? 'Message sent' : 'Message ready to send'}</h2>
                <p style={{ color: 'var(--muted)', maxWidth: 380, margin: '0 auto 20px' }}>
                  {sentVia === 'endpoint'
                    ? 'Thanks! I will get back to you within 24 hours.'
                    : 'Your email app should open with the brief filled in. If not, write to me directly at the address shown on the page.'}
                </p>
                <button type="button" className="ct-btn-s ct-mono" onClick={reset}>Send another</button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate>
                <h2>Start a project</h2>
                <p>Takes about a minute. The more detail, the better my reply.</p>

                <div className="ct-row ct-field">
                  <div>
                    <label className="ct-label ct-mono" htmlFor="name">Your name *</label>
                    <input
                      id="name" name="name" value={form.name} onChange={onChange}
                      className={errors.name ? 'ct-bad' : ''}
                      placeholder="e.g. Alex Rivera" autoComplete="name"
                    />
                  </div>
                  <div>
                    <label className="ct-label ct-mono" htmlFor="email">Email *</label>
                    <input
                      id="email" name="email" type="email" value={form.email} onChange={onChange}
                      className={errors.email ? 'ct-bad' : ''}
                      placeholder="alex@company.com" autoComplete="email"
                    />
                  </div>
                </div>

                <div className="ct-field">
                  <span className="ct-label ct-mono">I need help with</span>
                  <Chips options={SERVICES} value={service} onChange={setService} />
                </div>

                <div className="ct-field">
                  <span className="ct-label ct-mono">Budget (USD)</span>
                  <Chips options={BUDGETS} value={budget} onChange={setBudget} />
                </div>

                <div className="ct-field">
                  <span className="ct-label ct-mono">Timeline</span>
                  <Chips options={TIMES} value={time} onChange={setTime} />
                </div>

                <div className="ct-field">
                  <label className="ct-label ct-mono" htmlFor="message">
                    Project details *
                    <span className="ct-count">{form.message.length} / 800</span>
                  </label>
                  <textarea
                    id="message" name="message" maxLength={800} value={form.message} onChange={onChange}
                    className={errors.message ? 'ct-bad' : ''}
                    placeholder="What are you building, who is it for, and what does success look like?"
                  />
                </div>

                <button type="submit" className="ct-send ct-mono" disabled={sending}>
                  {sending ? 'Preparing…' : 'Send inquiry ↗'}
                </button>
                <p className="ct-note">🔒 Your details are only used to reply to this inquiry.</p>
              </form>
            )}
          </Card>
        </div>
      </div>

      <div className={`ct-toast ${toast ? 'ct-on' : ''}`} role="status" aria-live="polite">{toast}</div>
    </section>
  );
}
