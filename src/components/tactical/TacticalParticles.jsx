import { useEffect, useRef } from 'react';

export default function TacticalParticles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const ctx = canvas.getContext('2d');
    let width = window.innerWidth;
    let height = window.innerHeight;
    let rafId = null;

    const pointer = { x: width * 0.5, y: height * 0.5, active: false };
    const sparks = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    // Reduced density on mobile/touch, restrained on desktop
    const count = isTouch
      ? 12
      : Math.min(32, Math.max(16, Math.floor((width * height) / 50000)));

    const particles = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * (isTouch ? 0.16 : 0.24),
      vy: (Math.random() - 0.5) * (isTouch ? 0.16 : 0.24),
      size: Math.random() * 1.2 + 0.8,
      isGold: idx % 3 === 0,
    }));

    const onPointerMove = (e) => {
      if (e.pointerType !== 'mouse') return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const onPointerDown = (e) => {
      const target =
        e.target instanceof Element
          ? e.target.closest('button, a, .mission-card, .tactical-panel')
          : null;
      if (!target) return;

      for (let i = 0; i < 7; i += 1) {
        const angle = (Math.PI * 2 * i) / 7 + (Math.random() - 0.5) * 0.3;
        const speed = 1.2 + Math.random() * 1.6;
        sparks.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
        });
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('resize', resize, { passive: true });

    const tick = () => {
      if (!document.hidden) {
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < particles.length; i += 1) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < -16) p.x = width + 16;
          if (p.x > width + 16) p.x = -16;
          if (p.y < -16) p.y = height + 16;
          if (p.y > height + 16) p.y = -16;

          if (!isTouch && pointer.active) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const distSq = dx * dx + dy * dy;
            if (distSq > 1 && distSq < 130 * 130) {
              const dist = Math.sqrt(distSq);
              const push = ((130 - dist) / 130) * 0.36;
              p.x += (dx / dist) * push;
              p.y += (dy / dist) * push;
            }
          }

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = p.isGold
            ? 'rgba(198, 161, 91, 0.45)'
            : 'rgba(233, 237, 241, 0.24)';
          ctx.fill();

          if (!isTouch) {
            for (let j = i + 1; j < particles.length; j += 1) {
              const q = particles[j];
              const dx = p.x - q.x;
              const dy = p.y - q.y;
              const distSq = dx * dx + dy * dy;
              if (distSq < 115 * 115) {
                const alpha = (1 - Math.sqrt(distSq) / 115) * 0.1;
                ctx.beginPath();
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(q.x, q.y);
                ctx.strokeStyle =
                  p.isGold || q.isGold
                    ? `rgba(198, 161, 91, ${alpha.toFixed(3)})`
                    : `rgba(166, 176, 186, ${alpha.toFixed(3)})`;
                ctx.lineWidth = 0.7;
                ctx.stroke();
              }
            }
          }
        }

        for (let s = sparks.length - 1; s >= 0; s -= 1) {
          const sp = sparks[s];
          sp.x += sp.vx;
          sp.y += sp.vy;
          sp.vx *= 0.94;
          sp.vy *= 0.94;
          sp.life -= 0.045;
          if (sp.life <= 0) {
            sparks.splice(s, 1);
            continue;
          }
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, 1.5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(198, 161, 91, ${sp.life.toFixed(2)})`;
          ctx.fill();
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="tactical-particles" aria-hidden="true" />;
}
