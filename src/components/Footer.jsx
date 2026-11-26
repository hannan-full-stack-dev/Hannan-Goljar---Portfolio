import React from 'react';
import { scrollToTop } from '../lib/scroll.js';
import { SITE } from '../data/site.js';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-line" />

      <div className="footer-container">
        <div className="footer-left">
          <p className="copyright">
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
        </div>

        <div className="footer-center">
          <span className="dot green" aria-hidden="true" />
          <span className="footer-tagline">Crafting digital experiences • Available for work</span>
        </div>

        <div className="footer-right">
          <button type="button" className="back-to-top-btn" onClick={() => scrollToTop()} aria-label="Back to top">
            <span>Back to top</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
          </button>
        </div>
      </div>
    </footer>
  );
}
