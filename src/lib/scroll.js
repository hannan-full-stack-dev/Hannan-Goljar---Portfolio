import Lenis from 'lenis';

/* Lenis smooth-scroll singleton + scroll lock (modal খোলা থাকলে background scroll বন্ধ) */
let lenis = null;
let locks = 0;

export function initScroll() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return () => {};

  lenis = new Lenis({
    duration: 1.1,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    autoRaf: true, // touch device এ native scroll ব্যবহার হয় (syncTouch: false)
  });

  return () => {
    lenis?.destroy();
    lenis = null;
  };
}

export function scrollToTop({ immediate = false } = {}) {
  if (lenis && !immediate) lenis.scrollTo(0, { duration: 0.8 });
  else if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
  else window.scrollTo({ top: 0, behavior: immediate ? 'auto' : 'smooth' });
}

export function lockScroll() {
  locks += 1;
  lenis?.stop();
  document.documentElement.classList.add('scroll-locked');
}

export function unlockScroll() {
  locks = Math.max(0, locks - 1);
  if (locks === 0) {
    lenis?.start();
    document.documentElement.classList.remove('scroll-locked');
  }
}
