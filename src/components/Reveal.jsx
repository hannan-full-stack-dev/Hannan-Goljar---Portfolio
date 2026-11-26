import React, { useEffect, useRef, useState } from 'react';

/*
  Scroll-reveal wrapper.
  - scrollUpOnly: section নিচে scroll করে পার হয়ে গেলে লুকায়, উপরে ফিরলে আবার smooth reveal হয়
  - অন্যগুলো: viewport এ ঢুকলে reveal, বের হলে hide
  - threshold 0 → অনেক লম্বা section (mobile এ) কখনো "invisible" থেকে যায় না
  - reduced-motion হলে কোনো animation ছাড়াই দেখায়
*/
export default function Reveal({ children, delay = 0, scrollUpOnly = false }) {
  const [visible, setVisible] = useState(true);
  const ref = useRef(null);
  const passedAbove = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || !('IntersectionObserver' in window)) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (scrollUpOnly) {
          if (!entry.isIntersecting && entry.boundingClientRect.top < 0) {
            passedAbove.current = true;
            setVisible(false);
          } else if (entry.isIntersecting && passedAbove.current) {
            setVisible(true);
          }
        } else {
          setVisible(entry.isIntersecting);
        }
      },
      { threshold: 0, rootMargin: '0px 0px -8% 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [scrollUpOnly]);

  return (
    <div
      ref={ref}
      className="reveal-block"
      data-state={visible ? 'visible' : 'hidden'}
      style={delay ? { transitionDelay: `${delay}s` } : undefined}
    >
      {children}
    </div>
  );
}
