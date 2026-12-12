import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function TacticalPreloader() {
  const [done, setDone] = useState(() => {
    try {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true;
      return sessionStorage.getItem('tactical-boot-done') === '1';
    } catch {
      return false;
    }
  });

  const [progress, setProgress] = useState(25);
  const [statusText, setStatusText] = useState('SYSTEM INITIALIZATION');

  const rootRef = useRef(null);
  const topDoorRef = useRef(null);
  const bottomDoorRef = useRef(null);
  const scanRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    if (done) return undefined;

    let cancelled = false;

    const finishBoot = () => {
      if (cancelled) return;
      setProgress(100);
      setStatusText('STATUS: READY');

      try {
        sessionStorage.setItem('tactical-boot-done', '1');
      } catch {
        // Ignore storage errors
      }

      const tl = gsap.timeline({
        onComplete: () => {
          if (!cancelled) setDone(true);
        },
      });

      tl.to(scanRef.current, {
        scaleX: 1,
        opacity: 1,
        duration: 0.24,
        ease: 'power2.out',
      })
        .to(contentRef.current, {
          opacity: 0,
          y: -10,
          duration: 0.18,
          ease: 'power2.in',
        })
        .to(
          [topDoorRef.current, bottomDoorRef.current],
          {
            yPercent: (i) => (i === 0 ? -100 : 100),
            duration: 0.42,
            ease: 'power3.inOut',
          },
          '-=0.05'
        );
    };

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        cancelled = true;
        try {
          sessionStorage.setItem('tactical-boot-done', '1');
        } catch {
          // Ignore
        }
        setDone(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    // Genuine essential asset loading (fonts + hero profile photo)
    const preloadImg = new Image();
    preloadImg.src = '/profile.jpg';

    const imgReady = new Promise((resolve) => {
      if (preloadImg.complete) {
        resolve();
      } else {
        preloadImg.onload = resolve;
        preloadImg.onerror = resolve;
      }
    });

    const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();

    setTimeout(() => {
      if (!cancelled) {
        setProgress(55);
        setStatusText('LOADING OPERATOR DOSSIER');
      }
    }, 120);

    Promise.all([imgReady, fontsReady]).then(() => {
      if (!cancelled) {
        setProgress(85);
        setStatusText('PROFILE: SUDINESH REDDY');
        setTimeout(finishBoot, 220);
      }
    });

    // Hard safety cap so slow networks never stall the site
    const safetyTimer = window.setTimeout(finishBoot, 1100);

    return () => {
      cancelled = true;
      window.clearTimeout(safetyTimer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [done]);

  if (done) return null;

  return (
    <div
      ref={rootRef}
      className="tactical-preloader"
      role="status"
      aria-label="Initializing operator dossier"
    >
      <div ref={topDoorRef} className="preloader-door preloader-door-top" />
      <div ref={bottomDoorRef} className="preloader-door preloader-door-bottom" />

      <div ref={contentRef} className="preloader-hud">
        <button
          type="button"
          className="preloader-skip"
          onClick={() => {
            try {
              sessionStorage.setItem('tactical-boot-done', '1');
            } catch {
              // Ignore
            }
            setDone(true);
          }}
        >
          SKIP [ESC]
        </button>

        <span className="preloader-tag">// OPERATOR INITIALIZATION</span>
        <strong className="preloader-name">SUDINESH REDDY</strong>
        <span className="preloader-status">{statusText}</span>

        <div className="preloader-bar-track">
          <div className="preloader-bar-fill" style={{ width: `${progress}%` }} />
        </div>

        <div ref={scanRef} className="preloader-scan-line" />
      </div>
    </div>
  );
}
