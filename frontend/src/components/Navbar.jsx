import React, { useState, useEffect } from 'react';
import { Download, Menu, X, Palette } from 'lucide-react';
import { personalInfo } from '../data/portfolio';

const NAV_ITEMS = [
  { id: 'about', label: 'about' },
  { id: 'skills', label: 'skills' },
  { id: 'projects', label: 'projects' },
  { id: 'experience', label: 'experience' },
  { id: 'education', label: 'education' },
  { id: 'contact', label: 'contact' },
];

const THEMES = [
  { id: 'cyan', label: 'Cyan', color: '#38bdf8' },
  { id: 'matrix', label: 'Matrix', color: '#00ff66' },
  { id: 'tokyo', label: 'Tokyo', color: '#7aa2f7' },
  { id: 'amber', label: 'Amber', color: '#f59e0b' },
  { id: 'github', label: 'Slate', color: '#3fb950' },
];

export const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [currentTheme, setCurrentTheme] = useState(() => {
    return localStorage.getItem('portfolio_terminal_theme') || 'cyan';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', currentTheme);
    localStorage.setItem('portfolio_terminal_theme', currentTheme);
  }, [currentTheme]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 140;
      for (const item of [...NAV_ITEMS].reverse()) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(item.id);
          return;
        }
      }
      setActiveSection('home');
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="terminal-navbar" role="banner">
      <div className="terminal-navbar-inner">
        {/* Brand */}
        <button
          type="button"
          onClick={() => scrollToSection('home')}
          className="terminal-nav-brand"
          title="Return to top"
        >
          <span className="brand-prompt">&gt;_</span>
          <span className="brand-path">~/portfolio</span>
        </button>

        {/* Desktop Nav Items */}
        <nav className="terminal-nav-desktop" aria-label="Main Navigation">
          <span className="nav-separator">|</span>
          {NAV_ITEMS.map((item, index) => (
            <React.Fragment key={item.id}>
              <button
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`nav-link-btn ${activeSection === item.id ? 'is-active' : ''}`}
              >
                {item.label}
              </button>
              {index < NAV_ITEMS.length - 1 && <span className="nav-separator">|</span>}
            </React.Fragment>
          ))}
        </nav>

        {/* Right Actions: Theme Picker & Resume Button */}
        <div className="terminal-nav-actions">
          {/* Theme Switcher */}
          <div className="theme-picker-wrapper" title="Change Terminal Theme Color">
            <Palette size={13} className="text-terminal-text-muted ml-1" />
            {THEMES.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setCurrentTheme(t.id)}
                className={`theme-pill-btn ${currentTheme === t.id ? 'is-active' : ''}`}
                style={{
                  color: currentTheme === t.id ? '#000000' : t.color,
                }}
              >
                {t.label}
              </button>
            ))}
          </div>

          <a
            href={personalInfo.resumeUrl}
            download="Gunasekar_Resume.pdf"
            className="term-btn term-btn--sm"
            title="Download Gunasekar Resume (PDF)"
          >
            <Download size={13} />
            <span>Resume</span>
          </a>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="nav-mobile-toggle"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="terminal-mobile-menu" role="menu">
          {/* Mobile Theme Selector */}
          <div className="flex items-center justify-between pb-3 mb-2 border-b border-terminal-border">
            <span className="text-terminal-text-muted text-xs">Color Scheme:</span>
            <div className="flex items-center gap-1.5 flex-wrap">
              {THEMES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setCurrentTheme(t.id)}
                  className={`theme-pill-btn text-xs ${currentTheme === t.id ? 'is-active' : ''}`}
                  style={{
                    color: currentTheme === t.id ? '#000000' : t.color,
                  }}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mobile-menu-header">
            <span className="text-muted">Directory Navigation:</span>
          </div>

          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`mobile-nav-link ${activeSection === item.id ? 'is-active' : ''}`}
              onClick={() => scrollToSection(item.id)}
            >
              <span className="term-prompt-user">{personalInfo.user}</span>
              <span className="text-muted">@portfolio:~/</span>
              <span className="text-white font-medium">{item.label}</span>
            </button>
          ))}

          <div className="mobile-menu-footer">
            <a
              href={personalInfo.resumeUrl}
              download="Gunasekar_Resume.pdf"
              className="term-btn term-btn--primary term-btn--sm w-full"
            >
              <Download size={13} />
              <span>Download Official Resume (PDF)</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
