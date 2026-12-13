import { useEffect, useState } from 'react';

const SESSION_KEY = 'stark_boot_seen';

export default function TacticalPreloader({ onComplete }) {
  const [visible, setVisible] = useState(() => {
    try {
      if (typeof window === 'undefined') return false;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
      return !window.sessionStorage.getItem(SESSION_KEY);
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!visible) {
      onComplete?.();
      return undefined;
    }

    const finish = () => {
      try {
        window.sessionStorage.setItem(SESSION_KEY, '1');
      } catch {
        // ignore storage errors
      }
      setVisible(false);
      onComplete?.();
    };

    const onKeyDown = (e) => {
      if (e.key === 'Escape') finish();
    };

    window.addEventListener('keydown', onKeyDown);
    const timer = window.setTimeout(finish, 950);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.clearTimeout(timer);
    };
  }, [visible, onComplete]);

  if (!visible) return null;

  const dismiss = () => {
    try {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // ignore
    }
    setVisible(false);
    onComplete?.();
  };

  return (
    <div
      className="tactical-preloader"
      role="status"
      aria-label="Portfolio initialization"
      onClick={dismiss}
    >
      <div className="preloader-box">
        <div className="preloader-arc" aria-hidden="true">
          <span className="preloader-arc-ring" />
          <span className="preloader-arc-core" />
        </div>
        <div className="mono-label arc-text">// STARK-TECH DOSSIER INITIALIZING</div>
        <div className="preloader-title">SUDINESH REDDY VULUVALA</div>
        <div className="preloader-bar" aria-hidden="true">
          <span className="preloader-bar-fill" />
        </div>
        <button type="button" className="preloader-skip-btn" onClick={dismiss}>
          Skip intro (Esc)
        </button>
      </div>
    </div>
  );
}
