import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Download } from 'lucide-react';
import { personalInfo } from '../data/portfolio';

const NAV_ITEMS = [
  // { index: 0, id: 'home', label: 'home' },
  // { index: 1, id: 'about', label: 'about' },
  // { index: 2, id: 'skills', label: 'skills' },
  // { index: 3, id: 'projects', label: 'projects' },
  // { index: 4, id: 'experience', label: 'experience' },
  // { index: 5, id: 'education', label: 'education' },
  // { index: 6, id: 'contact', label: 'contact' },
];

const formatClock = (date) => {
  return date.toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
};

export const Navbar = ({ activeSection: controlledSection, onSectionChange }) => {
  const [internalSection, setInternalSection] = useState('home');
  const [clock, setClock] = useState(() => formatClock(new Date()));

  const activeSection = controlledSection ?? internalSection;

  const setActive = useCallback(
    (id) => {
      setInternalSection(id);
      if (onSectionChange) onSectionChange(id);
    },
    [onSectionChange]
  );

  const prefixActiveRef = useRef(false);
  const prefixTimerRef = useRef(null);
  const navRef = useRef(null);
  const linkRefs = useRef({});

  const clearPrefix = useCallback(() => {
    prefixActiveRef.current = false;
    if (prefixTimerRef.current) {
      clearTimeout(prefixTimerRef.current);
      prefixTimerRef.current = null;
    }
  }, []);

  const scrollToSection = useCallback(
    (id) => {
      setActive(id);
      if (id === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    [setActive]
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setClock(formatClock(new Date()));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        setActive('contact');
        return;
      }

      const scrollPos = window.scrollY + 120;
      for (const item of [...NAV_ITEMS].reverse()) {
        if (item.id === 'home') continue;
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPos) {
          setActive(item.id);
          return;
        }
      }
      setActive('home');
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [setActive]);

  useEffect(() => {
    const container = navRef.current;
    const activeLink = linkRefs.current[activeSection];
    if (!container || !activeLink) return;

    const left = activeLink.offsetLeft;
    const right = left + activeLink.offsetWidth;
    if (left < container.scrollLeft) {
      container.scrollTo({ left: left - 8, behavior: 'smooth' });
    } else if (right > container.scrollLeft + container.clientWidth) {
      container.scrollTo({
        left: right - container.clientWidth + 8,
        behavior: 'smooth',
      });
    }
  }, [activeSection]);

  // Quiet Ctrl+B then digit 0-6 keyboard jump
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (prefixActiveRef.current) {
        if (e.key === 'Escape') {
          clearPrefix();
          return;
        }
        if (!e.ctrlKey && !e.metaKey && !e.altKey && /^[0-6]$/.test(e.key)) {
          const target = NAV_ITEMS.find((w) => w.index === Number(e.key));
          clearPrefix();
          if (target) {
            e.preventDefault();
            scrollToSection(target.id);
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
  }, [clearPrefix, scrollToSection]);

  return (
    <header className="term-topbar" role="banner">
      <div className="term-topbar-inner">
        <button
          type="button"
          onClick={() => scrollToSection('home')}
          className="term-brand"
          title="Return to top"
        >
          <span>~</span>
          <span className="term-brand-host">/{personalInfo.host}</span>
        </button>

        <nav ref={navRef} className="term-nav" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                ref={(el) => {
                  linkRefs.current[item.id] = el;
                }}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`term-nav-link ${isActive ? 'is-active' : ''}`}
                aria-current={isActive ? 'page' : undefined}
              >
                {isActive ? `[${item.label}]` : item.label}
              </button>
            );
          })}
        </nav>

        <div className="term-topbar-right">
          <span className="term-clock" aria-label="Current time">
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
