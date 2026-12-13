import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import profile from '../data/profile.js';
import Icon from './Icon.jsx';

export default function CommandPalette({ isOpen, onClose, theme, onToggleTheme }) {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const dialogRef = useRef(null);
  const inputRef = useRef(null);
  const returnFocusRef = useRef(null);

  const items = useMemo(() => {
    const navActions = profile.navigation.map((n) => ({
      id: `nav-${n.label.toLowerCase()}`,
      group: 'Navigation',
      label: n.label,
      meta: n.path,
      run: () => {
        if (n.path.startsWith('/#')) {
          const hash = n.path.replace('/', '');
          navigate('/');
          window.setTimeout(() => {
            document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
          }, 80);
        } else {
          navigate(n.path);
        }
        onClose();
      },
    }));

    const projectActions = profile.projects.map((p) => ({
      id: `proj-${p.id}`,
      group: 'Projects',
      label: p.title,
      meta: `${p.missionId} · ${p.category}`,
      run: () => {
        navigate(`/projects/${p.id}`);
        onClose();
      },
    }));

    const quickActions = [
      {
        id: 'act-copy-email',
        group: 'Actions',
        label: copied ? 'Copied email to clipboard' : `Copy email (${profile.email})`,
        meta: 'Clipboard',
        run: async () => {
          try {
            await navigator.clipboard.writeText(profile.email);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1800);
          } catch {
            navigate('/contact');
            onClose();
          }
        },
      },
      {
        id: 'act-resume',
        group: 'Actions',
        label: 'Open Resume (PDF)',
        meta: 'Document',
        run: () => {
          window.open(profile.resume, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'act-github',
        group: 'Links',
        label: 'Open GitHub Profile',
        meta: 'github.com/sudineshvuluvala',
        run: () => {
          window.open(profile.github, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'act-linkedin',
        group: 'Links',
        label: 'Open LinkedIn Profile',
        meta: 'linkedin.com/in/sudineshreddyvuluvala',
        run: () => {
          window.open(profile.linkedin, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'act-theme',
        group: 'Appearance',
        label: `Switch to ${theme === 'editorial' ? 'Dark Marvel' : 'Editorial Light'} theme`,
        meta: 'Theme toggle',
        run: () => {
          onToggleTheme();
          onClose();
        },
      },
    ];

    const all = [...navActions, ...quickActions, ...projectActions];
    const q = query.trim().toLowerCase();
    if (!q) return all;
    return all.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.meta.toLowerCase().includes(q)
    );
  }, [query, copied, theme, navigate, onClose, onToggleTheme]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;
    returnFocusRef.current = document.activeElement;
    setQuery('');
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 10);

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((i) => (items.length ? (i + 1) % items.length : 0));
        return;
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((i) => (items.length ? (i - 1 + items.length) % items.length : 0));
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll(
          'input, button, [href], [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      if (returnFocusRef.current instanceof HTMLElement) {
        returnFocusRef.current.focus();
      }
    };
  }, [isOpen, onClose, items.length]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop-custom"
      role="presentation"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className="modal-panel command-palette-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="command-palette-title"
      >
        <div className="modal-panel-header">
          <div className="d-flex align-items-center gap-2">
            <Icon name="command" size={16} />
            <h2 id="command-palette-title" className="h6 mb-0">
              Quick jump
            </h2>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close quick jump"
          >
            <Icon name="x" size={18} />
          </button>
        </div>

        <div className="command-search-wrap">
          <Icon name="search" size={16} />
          <input
            ref={inputRef}
            type="search"
            className="command-search-input"
            placeholder="Jump to section, project, or action..."
            aria-label="Search commands"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && items[activeIndex]) {
                e.preventDefault();
                items[activeIndex].run();
              }
            }}
          />
          <kbd className="command-kbd">ESC</kbd>
        </div>

        <div className="command-results" role="listbox" aria-label="Available commands">
          {items.length === 0 ? (
            <div className="p-4 text-center secondary-text">No matching commands found.</div>
          ) : (
            items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="option"
                aria-selected={idx === activeIndex}
                className={`command-result-item ${idx === activeIndex ? 'is-active' : ''}`}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={item.run}
              >
                <div className="command-result-main">
                  <span className="mono-label">{item.group}</span>
                  <span className="command-result-label">{item.label}</span>
                </div>
                <span className="mono-label command-result-meta">{item.meta}</span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
