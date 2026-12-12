import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';

export default function TacticalTransition() {
  const location = useLocation();
  const overlayRef = useRef(null);
  const scanRef = useRef(null);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return undefined;
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    const overlay = overlayRef.current;
    const scan = scanRef.current;
    if (!overlay || !scan) return undefined;

    const tl = gsap.timeline();
    tl.set(overlay, { autoAlpha: 1, scaleY: 0, transformOrigin: 'top' })
      .set(scan, { scaleX: 0, opacity: 1 })
      .to(overlay, { scaleY: 1, duration: 0.16, ease: 'power2.inOut' })
      .to(scan, { scaleX: 1, duration: 0.16, ease: 'power2.out' }, '-=0.06')
      .to(overlay, {
        scaleY: 0,
        transformOrigin: 'bottom',
        duration: 0.2,
        ease: 'power2.inOut',
      })
      .set(overlay, { autoAlpha: 0 });

    return () => {
      tl.kill();
    };
  }, [location.pathname]);

  return (
    <div ref={overlayRef} className="tactical-transition-overlay" aria-hidden="true">
      <div ref={scanRef} className="tactical-transition-scan" />
    </div>
  );
}
