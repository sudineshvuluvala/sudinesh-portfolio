import { useEffect, useRef, useState } from 'react';

export default function TacticalCursor() {
  const reticleRef = useRef(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return undefined;

    setEnabled(true);
    const reticle = reticleRef.current;
    if (!reticle) return undefined;

    let rafId = null;
    const state = {
      x: -100,
      y: -100,
      rx: -100,
      ry: -100,
      visible: false,
      mode: 'default',
    };

    const onPointerMove = (e) => {
      if (e.pointerType !== 'mouse') return;
      state.x = e.clientX;
      state.y = e.clientY;
      state.visible = true;
      const target = e.target instanceof Element ? e.target : null;
      if (target?.closest('a, button, [role="button"], input, textarea, select')) {
        state.mode = 'interactive';
      } else {
        state.mode = 'default';
      }
    };

    const onPointerLeave = () => {
      state.visible = false;
    };

    const tick = () => {
      if (!document.hidden && reticle) {
        state.rx += (state.x - state.rx) * 0.22;
        state.ry += (state.y - state.ry) * 0.22;
        reticle.style.opacity = state.visible ? '1' : '0';
        reticle.style.transform = `translate3d(${state.rx}px, ${state.ry}px, 0) translate(-50%, -50%) scale(${state.mode === 'interactive' ? 1.25 : 1})`;
        reticle.dataset.mode = state.mode;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
    };
  }, []);

  if (!enabled) return null;

  return <div ref={reticleRef} className="tactical-cursor-reticle" aria-hidden="true" />;
}
