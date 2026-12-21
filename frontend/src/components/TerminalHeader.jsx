import React from 'react';
import { Terminal as TerminalIcon } from 'lucide-react';
import { personalInfo } from '../data/portfolio';

export const TerminalHeader = ({ currentSection = '~' }) => {
  return (
    <div className="terminal-titlebar">
      <div className="terminal-dots" aria-hidden="true">
        <span className="terminal-dot" />
        <span className="terminal-dot" />
        <span className="terminal-dot" />
      </div>

      <div className="terminal-title">
        <TerminalIcon size={13} className="shrink-0 text-terminal-text-muted" />
        <span className="truncate">
          {personalInfo.user}@{personalInfo.host}:{' '}
          <span className="text-terminal-text">{currentSection}</span>
        </span>
      </div>

      <div className="terminal-status-badge">
        <span className="status-indicator-dot" />
        <span>bash 5.2</span>
      </div>
    </div>
  );
};

export default TerminalHeader;
