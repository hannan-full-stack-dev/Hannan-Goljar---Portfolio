import React, { useEffect, useRef } from 'react';

/*
  Interactive particle background.
  - Mobile এ কম particle, DPR-aware (sharp), shadowBlur বাদ (অনেক heavy ছিল)
  - tab hidden হলে animation থামে, reduced-motion এ শুধু static frame
  - Custom cursor এখানে নেই — সেটা CustomCursor.jsx এ আলাদা (আগে দুটো cursor একসাথে চলত)
*/
export default function CanvasBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    let width = 0;
    let height = 0;
    let raf = 0;
    let running = false;
    let particles = [];
    const mouse = { x: -9999, y: -9999, radius: 140 };

    const countFor = (w) => Math.max(26, Math.min(80, Math.round(w / 18)));

    const makeParticle = () => {
      const r = Math.random;
      return {
        x: r() * width,
        y: r() * height,
        size: r() * 2 + 1,
        vx: (r() - 0.5) * 0.7,
        vy: (r() - 0.5) * 0.7,
        color: `rgba(${Math.floor(r() * 100 + 155)}, ${Math.floor(r() * 150 + 100)}, 255, ${r() * 0.6 + 0.25})`,
      };
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const target = countFor(width);
      if (particles.length > target) particles.length = target;
      while (particles.length < target) particles.push(makeParticle());
    };

    const LINK = 110;

    const draw = (step) => {
      ctx.clearRect(0, 0, width, height);

      for (let a = 0; a < particles.length; a++) {
        const pa = particles[a];
        for (let b = a + 1; b < particles.length; b++) {
          const pb = particles[b];
          const dx = pa.x - pb.x;
          const dy = pa.y - pb.y;
          const dist = Math.hypot(dx, dy);
          if (dist < LINK) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(59, 130, 246, ${(1 - dist / LINK) * 0.8})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(pa.x, pa.y);
            ctx.lineTo(pb.x, pb.y);
            ctx.stroke();
          }
        }
      }

      for (const p of particles) {
        if (step) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;

          if (finePointer) {
            const dx = mouse.x - p.x;
            const dy = mouse.y - p.y;
            const d = Math.hypot(dx, dy);
            if (d < mouse.radius && d > 0) {
              const force = (mouse.radius - d) / mouse.radius;
              p.x -= (dx / d) * force * 3;
              p.y -= (dy / d) * force * 3;
            }
          }
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      }
    };

    const loop = () => {
      draw(true);
      raf = requestAnimationFrame(loop);
    };

    const start = () => {
      if (running || reduce) return;
      running = true;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const onVisibility = () => (document.hidden ? stop() : start());
    const onMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const onLeave = () => {
      mouse.x = mouse.y = -9999;
    };

    // শুধু width বদলালেই particle পুনর্বিন্যাস (mobile এ address-bar এর কারণে height বদলালে jitter হয় না)
    let lastW = window.innerWidth;
    const onResize = () => {
      if (window.innerWidth !== lastW) {
        lastW = window.innerWidth;
        resize();
        if (reduce) draw(false);
      }
    };

    resize();
    if (reduce) draw(false);
    else start();

    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', onVisibility);
    if (finePointer) {
      window.addEventListener('pointermove', onMove, { passive: true });
      document.documentElement.addEventListener('mouseleave', onLeave);
    }

    return () => {
      stop();
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="interactive-canvas" aria-hidden="true" />;
}
