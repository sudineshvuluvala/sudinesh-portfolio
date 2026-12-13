import { useState } from 'react';
import profile from '../data/profile.js';
import Icon from './Icon.jsx';

const PRESET_COMMANDS = ['whoami', 'skills', 'projects', 'certs', 'contact', 'help', 'clear'];

function runTerminalCommand(raw) {
  const cmd = raw.trim().toLowerCase();
  if (!cmd) return '';
  if (cmd === 'help') {
    return 'Commands: whoami | skills | projects | certs | contact | clear | help';
  }
  if (cmd === 'whoami') {
    return `${profile.name}\n${profile.headline}\n${profile.location}\n${profile.secondaryHeadline}`;
  }
  if (cmd === 'skills') {
    return profile.skills
      .map((g) => `${g.title}: ${g.items.map((i) => i.name).join(', ')}`)
      .join('\n');
  }
  if (cmd === 'projects') {
    return profile.projects
      .map((p) => `${p.missionId} · ${p.title} [${p.stack.slice(0, 4).join(', ')}]`)
      .join('\n');
  }
  if (cmd === 'certs') {
    return profile.certifications
      .slice(0, 6)
      .map((c) => `• ${c.title} (${c.issuer}, ${c.date})`)
      .join('\n') + `\n...plus ${Math.max(0, profile.certifications.length - 6)} more on /certifications`;
  }
  if (cmd === 'contact') {
    return `Email: ${profile.email}\nGitHub: ${profile.github}\nLinkedIn: ${profile.linkedin}`;
  }
  return `Unknown command "${cmd}". Type "help" for available commands.`;
}

export default function TerminalCard() {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([
    {
      cmd: 'whoami',
      out: `${profile.name} · ${profile.headline}\nType a command or tap a preset below.`,
    },
  ]);

  const execute = (cmd) => {
    const clean = cmd.trim().toLowerCase();
    if (!clean) return;
    if (clean === 'clear') {
      setHistory([]);
      return;
    }
    const out = runTerminalCommand(clean);
    setHistory((prev) => [...prev, { cmd: clean, out }]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    execute(input);
    setInput('');
  };

  return (
    <div className="terminal-card" aria-label="Interactive profile terminal">
      <div className="terminal-topbar">
        <span className="mono-label arc-text">
          <Icon name="terminal" size={14} className="me-1" />
          // STARK-OS DOSSIER CONSOLE
        </span>
        <span className="mono-label">READ-ONLY</span>
      </div>

      <div className="terminal-presets" role="group" aria-label="Preset terminal commands">
        {PRESET_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            className="terminal-preset-btn"
            onClick={() => execute(cmd)}
          >
            {cmd}
          </button>
        ))}
      </div>

      <div className="terminal-output" aria-live="polite">
        {history.length === 0 ? (
          <div className="terminal-line-res">Console cleared. Tap a preset or type &quot;help&quot;.</div>
        ) : (
          history.map((entry, i) => (
            <div key={`${entry.cmd}-${i}`}>
              <div className="terminal-line-cmd">$ {entry.cmd}</div>
              <div className="terminal-line-res">{entry.out}</div>
            </div>
          ))
        )}
      </div>

      <form className="terminal-input-row" onSubmit={handleSubmit}>
        <span className="mono-label gold-text" aria-hidden="true">
          &gt;
        </span>
        <input
          type="text"
          className="terminal-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type whoami, skills, projects, certs, contact..."
          aria-label="Terminal command input"
        />
        <button type="submit" className="terminal-preset-btn">
          Run
        </button>
      </form>
    </div>
  );
}
