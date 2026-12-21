import React from 'react';
import { Terminal as TerminalIcon } from 'lucide-react';
import { personalInfo } from '../data/portfolio';

export const TerminalHeader = ({ currentSection = '~' }) => {
  return (
    <div className="terminal-titlebar">
      <div className="terminal-dots" aria-hidden="true">
        <span className="terminal-dot terminal-dot--red" title="Close" />
        <span className="terminal-dot terminal-dot--yellow" title="Minimize" />
        <span className="terminal-dot terminal-dot--green" title="Maximize" />
      </div>

      <div className="terminal-title">
        <TerminalIcon size={13} className="text-terminal-muted" />
        <span>{personalInfo.user}@{personalInfo.host}: {currentSection}</span>
      </div>

      <div className="terminal-status-badge">
        <span className="status-indicator-dot" />
        <span>bash 5.2</span>
      </div>
    </div>
  );
};

export default TerminalHeader;
