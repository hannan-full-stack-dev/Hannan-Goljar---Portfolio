import React from 'react';
import { MARQUEE_SKILLS } from '../data/skills.jsx';

const EDUCATION = [
  {
    id: 'degree1',
    period: '2022 — 2026',
    title: 'Diploma in Computer Science & Technology (CST)',
    institution: 'Cumilla Govt. Polytechnic Institute',
    image: '/images/college.webp',
    width: 640,
    height: 240,
  },
  {
    id: 'school1',
    period: '2016 — 2021',
    title: 'High School',
    institution: 'Naiyair DR. Khandaker Mosharraf Hossain High School',
    image: '/images/school.webp',
    width: 640,
    height: 637,
  },
];

export default function EducationAndSkills() {
  return (
    <section className="section-grid-container" aria-label="Education and skills">
      {/* LEFT: EDUCATION */}
      <div className="section-column">
        <h2 className="section-heading">Education &amp; Journey</h2>

        <ol className="edu-timeline">
          {EDUCATION.map((edu) => (
            <li key={edu.id} className="edu-timeline-item">
              <div className="timeline-node" aria-hidden="true">
                <span className="timeline-dot" />
                <span className="timeline-line" />
              </div>

              <div className="timeline-content">
                <span className="edu-period">{edu.period}</span>
                <h3 className="edu-degree">{edu.title}</h3>
                <p className="edu-institution">{edu.institution}</p>

                <div className="edu-image-reveal">
                  <div className="edu-image-wrapper">
                    <img src={edu.image} alt={edu.institution} width={edu.width} height={edu.height} loading="lazy" decoding="async" />
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>

      {/* RIGHT: SKILLS */}
      <div className="section-column">
        <h2 className="section-heading">Skills &amp; Expertise</h2>

        <div className="skills-marquee-card skills-card-container">
          <ul className="marquee-track" aria-label="Technologies I work with">
            {[...MARQUEE_SKILLS, ...MARQUEE_SKILLS].map((skill, index) => (
              <li
                key={`${skill.id}-${index}`}
                className="marquee-item"
                title={skill.name}
                aria-hidden={index >= MARQUEE_SKILLS.length ? 'true' : undefined}
              >
                <span className="skill-icon">
                  <skill.Icon style={{ color: skill.color }} aria-label={skill.name} />
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="skills-desc-card skills-card-container">
          <div className="dot-wrapper">
            <span className="glowing-blue-dot" />
          </div>
          <p className="skills-desc-text">
            I’m driven by continuous learning and real-world problem solving, with a passion for building scalable web applications and growing as a full-stack developer in the global tech ecosystem.
          </p>
        </div>
      </div>
    </section>
  );
}
