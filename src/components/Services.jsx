import React from 'react';
import { featuredProject, archiveProjects } from '../data/projects.js';
import { SERVICES, SERVICES_LEAD, PROCESS, SERVICES_CTA } from '../data/services.js';
import '../styles/services.css';

const ALL_PROJECTS = [featuredProject, ...archiveProjects];
const findProject = (id) => ALL_PROJECTS.find((p) => p.id === id);

const ArrowUpRight = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17L17 7M8 7h9v9" />
  </svg>
);

export default function Services({ navigate }) {
  const go = (id) => (e) => {
    e.preventDefault();
    navigate?.(id);
  };

  return (
    <section className="sv-root" aria-labelledby="sv-title">
      <header className="sv-header">
        <h1 id="sv-title" className="sv-title">
          <span>Ideas,</span>
          <span className="sv-serif">shipped.</span>
        </h1>
        <p className="sv-lead">{SERVICES_LEAD}</p>
      </header>

      <div className="sv-list">
        {SERVICES.map((service) => {
          const project = findProject(service.projectId);
          const href = project?.liveLink || project?.githubLink;

          return (
            <article key={service.id} className="sv-row" aria-labelledby={`sv-${service.id}`}>
              <div className="sv-body">
                <h2 id={`sv-${service.id}`} className="sv-row-title">{service.title}</h2>
                <p className="sv-summary">{service.summary}</p>

                <ul className="sv-points">
                  {service.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>

                <ul className="sv-tech" aria-label="Technologies used">
                  {service.tech.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>

              {project && href && (
                <a
                  className="sv-proof"
                  href={href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`${service.proofName}: open the live project (opens in a new tab)`}
                >
                  <img
                    src={project.image}
                    alt=""
                    width="1600"
                    height="720"
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="sv-proof-label">
                    <b>{service.proofName}</b>
                    <span className="sv-proof-cta">
                      Live project <ArrowUpRight />
                    </span>
                  </span>
                </a>
              )}
            </article>
          );
        })}
      </div>

      <section className="sv-process" aria-labelledby="sv-process-title">
        <h2 id="sv-process-title" className="sv-section-title">How a project runs</h2>
        <ol className="sv-steps">
          {PROCESS.map(([title, text], i) => (
            <li key={title} className="sv-step">
              <span className="sv-step-n" aria-hidden="true">{i + 1}</span>
              <div>
                <b>{title}</b>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <div className="sv-cta">
        <div className="sv-cta-text">
          <h2>{SERVICES_CTA.title}</h2>
          <p>{SERVICES_CTA.text}</p>
        </div>
        <div className="sv-cta-actions">
          <a href="#contact" className="sv-btn sv-btn-primary" onClick={go('contact')}>
            Start a project
          </a>
          <a href="#projects" className="sv-btn sv-btn-ghost" onClick={go('projects')}>
            See all projects
          </a>
        </div>
      </div>
    </section>
  );
}
