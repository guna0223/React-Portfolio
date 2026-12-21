import React from 'react';
import { personalInfo } from '../data/portfolio';

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="term-section term-section--footer">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="term-prompt mb-0 text-xs">
            <span className="term-prompt-user">{personalInfo.user}</span>
            <span className="term-prompt-at">@</span>
            <span className="term-prompt-host">{personalInfo.host}</span>
            <span className="term-prompt-symbol">:~$</span>
            <span className="term-prompt-cmd">exit 0</span>
          </div>
          <p className="text-xs text-terminal-text-muted">
            © {new Date().getFullYear()} {personalInfo.fullName}
          </p>
        </div>

        <button type="button" onClick={scrollToTop} className="term-link self-start sm:self-auto">
          top
        </button>
      </div>
    </footer>
  );
};

export default Footer;
