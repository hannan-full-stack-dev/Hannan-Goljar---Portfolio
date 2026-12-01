import React, { Suspense, lazy, useEffect, useRef } from 'react';
import CanvasBackground from './components/CanvasBackground.jsx';
import CustomCursor from './components/CustomCursor.jsx';
import ErrorBoundary from './components/ErrorBoundary.jsx';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import ExperienceSection from './components/Experience.jsx';
import AboutMeBento from './components/About.jsx';
import EducationAndSkills from './components/EducationAndSkills.jsx';
import Footer from './components/Footer.jsx';
import Reveal from './components/Reveal.jsx';
import useHashPage from './hooks/useHashPage.js';
import { initScroll, scrollToTop } from './lib/scroll.js';
import { SITE } from './data/site.js';

/* বাকি page গুলো দরকার হলে load হয় → প্রথম load অনেক দ্রুত */
const Projects = lazy(() => import('./components/Projects.jsx'));
const Services = lazy(() => import('./components/Services.jsx'));
const Credentials = lazy(() => import('./components/Credentials.jsx'));
const Craft = lazy(() => import('./components/Craft.jsx'));
const Contact = lazy(() => import('./components/Contact.jsx'));

const TITLES = {
  home: `${SITE.name} | ${SITE.role}`,
  projects: `Projects — ${SITE.name}`,
  services: `Services — ${SITE.name}`,
  credentials: `Credentials — ${SITE.name}`,
  craft: `Craft & Skills — ${SITE.name}`,
  contact: `Contact — ${SITE.name}`,
};

function PageLoader() {
  return (
    <div className="page-loader" role="status" aria-live="polite">
      <span className="page-loader-ring" />
      <span className="sr-only">Loading…</span>
    </div>
  );
}

export default function App() {
  const [page, navigate] = useHashPage();
  const mainRef = useRef(null);
  const firstRender = useRef(true);

  // Smooth scroll (Lenis) — একবারই চালু হয়
  useEffect(() => initScroll(), []);

  // Page বদলালে: title, scroll-to-top, keyboard focus
  useEffect(() => {
    document.title = TITLES[page] || TITLES.home;
    scrollToTop({ immediate: true });
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    mainRef.current?.focus({ preventScroll: true });
  }, [page]);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <CanvasBackground />
      <CustomCursor />
      <Nav page={page} navigate={navigate} />

      <main id="main-content" ref={mainRef} tabIndex={-1} className="main-container">
        <ErrorBoundary key={page}>
          <div key={page} className="page-transition">
            {page === 'home' && (
              <>
                <Reveal scrollUpOnly>
                  <Hero />
                </Reveal>
                <Reveal scrollUpOnly>
                  <ExperienceSection />
                </Reveal>
                <Reveal>
                  <AboutMeBento />
                </Reveal>
                <Reveal>
                  <EducationAndSkills />
                </Reveal>
              </>
            )}

            <Suspense fallback={<PageLoader />}>
              {page === 'projects' && <Projects />}
              {page === 'services' && <Services navigate={navigate} />}
              {/* Certificate তৈরি হলে nav এ আবার { id: 'credentials', label: 'Credentials' } যোগ করুন */}
              {page === 'credentials' && <Credentials navigate={navigate} />}
              {page === 'craft' && <Craft />}
              {page === 'contact' && <Contact />}
            </Suspense>
          </div>
        </ErrorBoundary>
      </main>

      <Footer />
    </>
  );
}
