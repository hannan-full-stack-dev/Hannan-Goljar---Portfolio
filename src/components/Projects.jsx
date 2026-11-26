import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { featuredProject, archiveProjects } from '../data/projects.js';
import { lockScroll, unlockScroll } from '../lib/scroll.js';

// SVG Icons
const GithubIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

const ExternalLinkIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
    <polyline points="15 3 21 3 21 9"></polyline>
    <line x1="10" y1="14" x2="21" y2="3"></line>
  </svg>
);

const OverviewIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="7" height="7"></rect>
    <rect x="14" y="3" width="7" height="7"></rect>
    <rect x="14" y="14" width="7" height="7"></rect>
    <rect x="3" y="14" width="7" height="7"></rect>
  </svg>
);

const VisionIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <circle cx="12" cy="12" r="4"></circle>
    <line x1="12" y1="2" x2="12" y2="4"></line>
    <line x1="12" y1="20" x2="12" y2="22"></line>
  </svg>
);

const StackIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
    <polyline points="2 17 12 22 22 17"></polyline>
    <polyline points="2 12 12 17 22 12"></polyline>
  </svg>
);


/* '#' বা ফাঁকা link মানে এখনো real link নেই → button দেখাব না (আগে dead link নতুন tab এ খুলত) */
const isRealLink = (url) => typeof url === 'string' && url.trim() !== '' && url.trim() !== '#';

/* Image লোড না হলে সুন্দর fallback, layout shift ছাড়াই */
function SafeImg({ src, alt, className, ...rest }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) {
    return <div className={`img-fallback ${className || ''}`} role="img" aria-label={alt}><span>{alt}</span></div>;
  }
  return <img src={src} alt={alt} className={className} loading="lazy" decoding="async" onError={() => setFailed(true)} {...rest} />;
}

function PillTabs({ value, onChange, labels }) {
  return (
    <div className="pill-tabs-container" role="tablist">
      <div className={`pill-slider ${value === 'tech' ? 'slide-right' : ''}`} />
      {['scope', 'tech'].map((key, i) => (
        <button
          key={key}
          type="button"
          role="tab"
          aria-selected={value === key}
          className={`pill-tab ${value === key ? 'active' : ''}`}
          onClick={() => onChange(key)}
        >
          {labels[i]}
        </button>
      ))}
    </div>
  );
}

// INDIVIDUAL ARCHIVE CARD (প্রতিটা card নিজে নিজে একবার reveal হয়)
function ArchiveCardItem({ proj, currentTab, onToggleTab, onOpenModal }) {
  const cardRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = cardRef.current;
    if (!node || !('IntersectionObserver' in window)) {
      setIsVisible(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0, rootMargin: '0px 0px -6% 0px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const hasCode = isRealLink(proj.codeLink);
  const hasLive = isRealLink(proj.liveLink);

  return (
    <article ref={cardRef} className={`archive-card archive-card-reveal ${isVisible ? 'is-visible' : ''}`}>
      <div className="archive-img-container">
        <SafeImg src={proj.image} alt={proj.title} width="800" height="450" />
      </div>

      <div className="archive-body">
        <h3 className="archive-card-title">{proj.title}</h3>

        <PillTabs value={currentTab} onChange={(tab) => onToggleTab(proj.id, tab)} labels={['Scope', 'Tech']} />

        <div className="desc-fixed-box">
          <p key={currentTab} className="archive-card-desc fade-text">
            {currentTab === 'scope' ? proj.scopeText : proj.techText}
          </p>
        </div>

        <div className="tech-stack">
          {proj.tags.map((tag) => (
            <span key={tag} className="tech-badge">{tag}</span>
          ))}
        </div>

        <div className="archive-card-buttons">
          {(hasCode || hasLive) && (
            <div className={`top-buttons-row ${hasCode && hasLive ? '' : 'single'}`}>
              {hasCode && (
                <a href={proj.codeLink} className="btn-archive btn-code" target="_blank" rel="noreferrer noopener">
                  <GithubIcon /> Code
                </a>
              )}
              {hasLive && (
                <a href={proj.liveLink} className="btn-archive btn-live-card" target="_blank" rel="noreferrer noopener">
                  Live
                </a>
              )}
            </div>
          )}

          <button type="button" className="btn-archive btn-view-details" onClick={() => onOpenModal(proj)}>
            View Details
          </button>
        </div>
      </div>
    </article>
  );
}

function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null);
  const titleId = 'project-modal-title';
  const code = project.codeLink || project.githubLink;

  // Scroll lock + Esc + focus management (আগে body.style.overflow hack ছিল, Lenis এর সাথে কাজ করত না)
  useEffect(() => {
    const previouslyFocused = document.activeElement;
    lockScroll();
    closeRef.current?.focus();
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      unlockScroll();
      previouslyFocused?.focus?.();
    };
  }, [onClose]);

  return createPortal(
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
      >
        <button ref={closeRef} type="button" className="modal-close-icon" onClick={onClose} aria-label="Close dialog">
          &times;
        </button>

        <div className="modal-banner-box">
          <SafeImg src={project.image || project.images?.[0]} alt={project.title} />
        </div>

        <h2 id={titleId} className="modal-project-title">{project.title}</h2>

        <div className="modal-main-grid">
          <div className="modal-left-col">
            <div className="modal-info-block">
              <div className="block-label"><OverviewIcon /> <span>PROJECT OVERVIEW</span></div>
              <p className="block-text">{project.overview}</p>
            </div>

            <div className="modal-info-block">
              <div className="block-label"><VisionIcon /> <span>IMPACT &amp; VISION</span></div>
              <p className="block-text">{project.impact}</p>
            </div>

            {project.visualBreakdown && (
              <div className="modal-info-block">
                <div className="block-label-sub">VISUAL BREAKDOWN</div>
                <div className="visual-breakdown-grid">
                  {project.visualBreakdown.map((imgUrl, i) => (
                    <div key={i} className="breakdown-img-wrapper">
                      <SafeImg src={imgUrl} alt={`${project.title} screenshot ${i + 1}`} />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="modal-right-col">
            <div className="modal-info-block">
              <div className="block-label"><StackIcon /> <span>STACK</span></div>
              <div className="modal-tags-wrapper">
                {project.tags.map((tag) => (
                  <span key={tag} className="modal-tag-badge">{tag}</span>
                ))}
              </div>
            </div>

            <div className="modal-action-buttons">
              {isRealLink(project.liveLink) && (
                <a href={project.liveLink} className="modal-primary-btn" target="_blank" rel="noreferrer noopener">
                  <ExternalLinkIcon /> Visit Live Site
                </a>
              )}
              {isRealLink(code) && (
                <a href={code} className="modal-secondary-btn" target="_blank" rel="noreferrer noopener">
                  <GithubIcon /> View Source
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

export default function Projects() {
  const [currentImgIndex, setCurrentImgIndex] = useState(0);
  const [activeTabs, setActiveTabs] = useState({});
  const [selectedProject, setSelectedProject] = useState(null);
  const [featuredTab, setFeaturedTab] = useState('scope');

  const images = featuredProject.images;
  const toggleTab = (id, tab) => setActiveTabs((prev) => ({ ...prev, [id]: tab }));
  const prevImage = () => setCurrentImgIndex((i) => (i === 0 ? images.length - 1 : i - 1));
  const nextImage = () => setCurrentImgIndex((i) => (i === images.length - 1 ? 0 : i + 1));
  const closeModal = React.useCallback(() => setSelectedProject(null), []);

  const hasGithub = isRealLink(featuredProject.githubLink);
  const hasLive = isRealLink(featuredProject.liveLink);

  return (
    <section className="projects-container" aria-label="Projects">
      <div className="projects-header">
        <h1 className="projects-title slide-from-left">
          Selected <span>Works</span>
        </h1>
        <p className="projects-subtitle subtitle-rise-reveal">
          A collection of web projects showcasing full-stack development, modern technologies, and real-world problem solving.
        </p>
      </div>

      {/* FEATURED PROJECT */}
      <div className="featured-card">
        <div className="carousel-wrapper">
          <div className="carousel-image-box">
            <SafeImg
              key={currentImgIndex}
              src={images[currentImgIndex]}
              alt={`${featuredProject.title} screenshot ${currentImgIndex + 1}`}
              className="carousel-image smooth-fade"
              width="800"
              height="500"
            />
            <button type="button" className="carousel-btn prev-btn" onClick={prevImage} aria-label="Previous image">&#10094;</button>
            <button type="button" className="carousel-btn next-btn" onClick={nextImage} aria-label="Next image">&#10095;</button>
          </div>
          <div className="carousel-dots">
            {images.map((_, index) => (
              <button
                key={index}
                type="button"
                aria-label={`Show image ${index + 1}`}
                aria-current={index === currentImgIndex}
                className={`dot ${index === currentImgIndex ? 'active' : ''}`}
                onClick={() => setCurrentImgIndex(index)}
              />
            ))}
          </div>
        </div>

        <div className="featured-info">
          <div className="info-header">
            <h2 className="project-name slide-from-top">{featuredProject.title}</h2>
            <PillTabs value={featuredTab} onChange={setFeaturedTab} labels={['Scope & Overview', 'Tech Architecture']} />
          </div>

          <div className="desc-fixed-box">
            <p key={featuredTab} className="project-desc fade-text">
              {featuredTab === 'scope' ? featuredProject.scopeText : featuredProject.techText}
            </p>
          </div>

          <div className="tech-stack">
            {featuredProject.tags.map((tag) => (
              <span key={tag} className="tech-badge">{tag}</span>
            ))}
          </div>

          <div className="action-btns">
            <button type="button" className="btn btn-detail" onClick={() => setSelectedProject(featuredProject)}>
              MORE DETAILS
            </button>
            {hasGithub && (
              <a href={featuredProject.githubLink} className="btn btn-github" target="_blank" rel="noreferrer noopener">
                <GithubIcon /> GITHUB
              </a>
            )}
            {hasLive && (
              <a href={featuredProject.liveLink} className="btn btn-live" target="_blank" rel="noreferrer noopener">
                LIVE
              </a>
            )}
          </div>
        </div>
      </div>

      {/* ARCHIVE */}
      <div className="archive-section">
        <div className="archive-header-wrapper">
          <div className="archive-line" />
          <h2 className="archive-title">A R C H I V E</h2>
          <div className="archive-line" />
        </div>

        <div className="archive-grid">
          {archiveProjects.map((proj) => (
            <ArchiveCardItem
              key={proj.id}
              proj={proj}
              currentTab={activeTabs[proj.id] || 'scope'}
              onToggleTab={toggleTab}
              onOpenModal={setSelectedProject}
            />
          ))}
        </div>
      </div>

      {selectedProject && <ProjectModal project={selectedProject} onClose={closeModal} />}
    </section>
  );
}
