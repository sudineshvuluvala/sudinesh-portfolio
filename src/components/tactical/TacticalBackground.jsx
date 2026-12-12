import { useEffect, useRef } from 'react';

export default function TacticalBackground() {
  const bgRef = useRef(null);

  useEffect(() => {
    const el = bgRef.current;
    if (!el) return undefined;

    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      el.classList.add('is-mobile-ambient');
      return undefined;
    }

    let rafId = null;
    const state = {
      targetX: window.innerWidth * 0.5,
      targetY: window.innerHeight * 0.35,
      x: window.innerWidth * 0.5,
      y: window.innerHeight * 0.35,
      trailX: window.innerWidth * 0.5,
      trailY: window.innerHeight * 0.35,
      cardBoost: 0,
      targetBoost: 0,
    };

    if (isTouch) {
      el.classList.add('is-mobile-ambient');
    }

    const lerp = (a, b, t) => a + (b - a) * t;

    const onPointerMove = (e) => {
      if (e.pointerType !== 'mouse') return;
      state.targetX = e.clientX;
      state.targetY = e.clientY;
      const overCard =
        e.target instanceof Element &&
        Boolean(e.target.closest('.mission-card, .tactical-panel, .surface-card'));
      state.targetBoost = overCard ? 1 : 0;
    };

    const onPointerDown = (e) => {
      if (e.pointerType === 'touch') {
        state.targetX = e.clientX;
        state.targetY = e.clientY;
        state.targetBoost = 0.8;
        window.setTimeout(() => {
          state.targetBoost = 0;
        }, 400);
      }
    };

    const tick = () => {
      if (!document.hidden) {
        state.x = lerp(state.x, state.targetX, isTouch ? 0.08 : 0.14);
        state.y = lerp(state.y, state.targetY, isTouch ? 0.08 : 0.14);
        state.trailX = lerp(state.trailX, state.targetX, 0.05);
        state.trailY = lerp(state.trailY, state.targetY, 0.05);
        state.cardBoost = lerp(state.cardBoost, state.targetBoost, 0.08);

        const gx = isTouch
          ? 0
          : ((state.x / Math.max(1, window.innerWidth)) - 0.5) * -12;
        const gy = isTouch
          ? 0
          : ((state.y / Math.max(1, window.innerHeight)) - 0.5) * -12;

        el.style.setProperty('--cursor-x', `${state.x.toFixed(1)}px`);
        el.style.setProperty('--cursor-y', `${state.y.toFixed(1)}px`);
        el.style.setProperty('--trail-x', `${state.trailX.toFixed(1)}px`);
        el.style.setProperty('--trail-y', `${state.trailY.toFixed(1)}px`);
        el.style.setProperty('--grid-x', `${gx.toFixed(1)}px`);
        el.style.setProperty('--grid-y', `${gy.toFixed(1)}px`);
        el.style.setProperty('--spot-alpha', (0.1 + state.cardBoost * 0.05).toFixed(3));
      }

      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, []);

  return (
    <div ref={bgRef} className="tactical-bg" aria-hidden="true">
      <div className="tactical-spotlight" />
      <div className="tactical-spotlight-trail" />
      <div className="tactical-grid-layer" />
      <div className="tactical-scanlines" />
    </div>
  );
}
