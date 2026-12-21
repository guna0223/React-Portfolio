import React from 'react';
import { ArrowUp } from 'lucide-react';
import { personalInfo } from '../data/portfolio';

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="term-section mt-10 pt-8 pb-14 border-t border-terminal-border text-xs sm:text-sm">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-5">
        <div>
          <div className="term-prompt m-0">
            <span className="term-prompt-prefix">
              <span className="term-prompt-user">{personalInfo.user}</span>
              <span className="term-prompt-at">@</span>
              <span className="term-prompt-host">{personalInfo.host}</span>
              <span className="term-prompt-symbol">:~$</span>
            </span>
            <span className="term-prompt-cmd">exit 0</span>
          </div>
          <div className="text-terminal-text-muted mt-2 text-xs font-mono">
            [Process completed] · Gunasekar D © {new Date().getFullYear()} · All rights reserved.
          </div>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-terminal-text-muted text-xs hidden md:inline font-mono">
            Designed with Linux CLI aesthetic
          </span>
          <button
            type="button"
            onClick={scrollToTop}
            className="term-btn term-btn--sm"
            title="Return to top"
          >
            <ArrowUp size={13} />
            <span>Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
