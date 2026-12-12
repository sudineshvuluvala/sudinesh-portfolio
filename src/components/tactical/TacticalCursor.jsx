import { useEffect, useRef } from 'react';

export default function TacticalCursor() {
  const dotRef = useRef(null);
  const reticleRef = useRef(null);

  useEffect(() => {
    const isFine = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFine || prefersReduced) return undefined;

    const dot = dotRef.current;
    const reticle = reticleRef.current;
    if (!dot || !reticle) return undefined;

    let rafId = null;
    let magneticTarget = null;

    const state = {
      tx: -100,
      ty: -100,
      rx: -100,
      ry: -100,
      visible: false,
      mode: 'default', // 'default' | 'link' | 'button' | 'card'
      clicking: false,
    };

    const lerp = (a, b, t) => a + (b - a) * t;

    const resolveMode = (target) => {
      if (!(target instanceof Element)) return 'default';
      if (target.closest('.mission-card')) return 'card';
      if (target.closest('.btn, button')) return 'button';
      if (target.closest('a, [role="button"], input, textarea, select')) return 'link';
      return 'default';
    };

    const onPointerMove = (e) => {
      state.tx = e.clientX;
      state.ty = e.clientY;
      if (!state.visible) {
        state.visible = true;
        state.rx = e.clientX;
        state.ry = e.clientY;
        dot.style.opacity = '1';
        reticle.style.opacity = '1';
      }

      state.mode = resolveMode(e.target);

      // Subtle magnetic pull on main CTA buttons
      const magEl =
        e.target instanceof Element ? e.target.closest('.magnetic-btn, .btn-accent') : null;
      if (magneticTarget && magneticTarget !== magEl) {
        magneticTarget.style.transform = '';
        magneticTarget = null;
      }
      if (magEl) {
        const rect = magEl.getBoundingClientRect();
        const dx = ((e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)) * 4.5;
        const dy = ((e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)) * 4.5;
        magEl.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
        magneticTarget = magEl;
      }
    };

    const onPointerDown = () => {
      state.clicking = true;
      reticle.dataset.click = 'true';
      window.setTimeout(() => {
        state.clicking = false;
        if (reticle) reticle.dataset.click = 'false';
      }, 180);
    };

    const onLeave = () => {
      state.visible = false;
      dot.style.opacity = '0';
      reticle.style.opacity = '0';
      if (magneticTarget) {
        magneticTarget.style.transform = '';
        magneticTarget = null;
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    const tick = () => {
      if (!document.hidden) {
        state.rx = lerp(state.rx, state.tx, 0.18);
        state.ry = lerp(state.ry, state.ty, 0.18);

        dot.style.transform = `translate3d(${state.tx}px, ${state.ty}px, 0) translate(-50%, -50%)`;
        reticle.style.transform = `translate3d(${state.rx.toFixed(
          1
        )}px, ${state.ry.toFixed(1)}px, 0) translate(-50%, -50%)`;

        reticle.dataset.mode = state.mode;
        dot.dataset.mode = state.mode;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('mouseleave', onLeave);
      if (magneticTarget) magneticTarget.style.transform = '';
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="tactical-cursor-dot" aria-hidden="true" />
      <div ref={reticleRef} className="tactical-cursor-reticle" aria-hidden="true">
        <span className="reticle-corner tl" />
        <span className="reticle-corner tr" />
        <span className="reticle-corner bl" />
        <span className="reticle-corner br" />
      </div>
    </>
  );
}
