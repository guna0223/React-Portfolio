import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Download } from 'lucide-react';
import { personalInfo } from '../data/portfolio';

const NAV_COMMANDS = [
  // { index: 0, id: 'whoami', label: 'whoami' },
  // { index: 1, id: 'about', label: 'about' },
  // { index: 2, id: 'skills', label: 'skills' },
  // { index: 3, id: 'projects', label: 'projects' },
  // { index: 4, id: 'experience', label: 'experience' },
  // { index: 5, id: 'education', label: 'education' },
  // { index: 6, id: 'contact', label: 'contact' },
];

const formatClock = (date) => {
  const time = date.toLocaleTimeString('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });
  return `${time.toUpperCase()} IST`;
};

export const Navbar = ({ activeSection, onRunCommand }) => {
  const [clock, setClock] = useState(() => formatClock(new Date()));
  const prefixActiveRef = useRef(false);
  const prefixTimerRef = useRef(null);

  const clearPrefix = useCallback(() => {
    prefixActiveRef.current = false;
    if (prefixTimerRef.current) {
      clearTimeout(prefixTimerRef.current);
      prefixTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setClock(formatClock(new Date()));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Quiet Ctrl+B then digit 0-6 runs the corresponding command
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (prefixActiveRef.current) {
        if (e.key === 'Escape') {
          clearPrefix();
          return;
        }
        if (!e.ctrlKey && !e.metaKey && !e.altKey && /^[0-6]$/.test(e.key)) {
          const target = NAV_COMMANDS.find((w) => w.index === Number(e.key));
          clearPrefix();
          if (target && onRunCommand) {
            e.preventDefault();
            onRunCommand(target.id);
          }
          return;
        }
        if (!['Control', 'Shift', 'Alt', 'Meta'].includes(e.key)) {
          clearPrefix();
        }
        return;
      }

      if (e.ctrlKey && !e.altKey && !e.metaKey && e.key.toLowerCase() === 'b') {
        e.preventDefault();
        prefixActiveRef.current = true;
        if (prefixTimerRef.current) clearTimeout(prefixTimerRef.current);
        prefixTimerRef.current = setTimeout(clearPrefix, 2500);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      clearPrefix();
    };
  }, [clearPrefix, onRunCommand]);

  return (
    <header className="term-topbar" role="banner">
      <div className="term-topbar-inner">
        <button
          type="button"
          onClick={() => onRunCommand?.('clear')}
          className="term-brand"
          title="Clear terminal"
        >
          <span>~</span>
          <span className="term-brand-host">/{personalInfo.host}</span>
        </button>

        <nav className="term-nav" aria-label="Terminal commands">
          {NAV_COMMANDS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onRunCommand?.(item.id)}
                className={`term-nav-link ${isActive ? 'is-active' : ''}`}
                aria-current={isActive ? 'page' : undefined}
              >
                {isActive ? `[${item.label}]` : item.label}
              </button>
            );
          })}
        </nav>

        <div className="term-topbar-right">
          <span className="term-clock" aria-label="Current time (IST)">
            {clock}
          </span>
          <a
            href={personalInfo.resumeUrl}
            download="Gunasekar_Resume.pdf"
            className="term-resume-link"
            title="Download Gunasekar_Resume.pdf"
          >
            <Download size={12} />
            <span>resume.pdf</span>
          </a>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
