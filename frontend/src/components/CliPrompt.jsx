import React, { useState, useRef } from 'react';
import { CornerDownLeft, Sparkles } from 'lucide-react';
import { personalInfo } from '../data/portfolio';

const AVAILABLE_COMMANDS = [
  { cmd: 'help', desc: 'Show list of available commands' },
  { cmd: 'about', desc: 'Navigate to developer profile (cat about.md)' },
  { cmd: 'skills', desc: 'Navigate to technical skills (tree skills/)' },
  { cmd: 'projects', desc: 'Navigate to projects (ls projects/)' },
  { cmd: 'experience', desc: 'Navigate to experience log (cat experience.log)' },
  { cmd: 'education', desc: 'Navigate to education details (cat education.txt)' },
  { cmd: 'contact', desc: 'Navigate to contact info (./contact.sh)' },
  { cmd: 'theme <name>', desc: 'Switch theme: cyan | matrix | tokyo | amber | github' },
  { cmd: 'whoami', desc: 'Print active developer identity' },
  { cmd: 'ls', desc: 'List portfolio directory contents' },
  { cmd: 'resume', desc: 'Download official resume (PDF)' },
  { cmd: 'clear', desc: 'Clear terminal output buffer' },
];

export const CliPrompt = () => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([]);
  const [cmdHistory, setCmdHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef(null);

  const executeCommand = (cmdStr) => {
    const raw = cmdStr.trim();
    if (!raw) return;

    const lower = raw.toLowerCase();
    setCmdHistory((prev) => [...prev, raw]);
    setHistoryIndex(-1);

    if (lower === 'clear' || lower === 'cls') {
      setHistory([]);
      setInput('');
      return;
    }

    let outputContent = null;

    if (lower === 'help') {
      outputContent = (
        <div className="cli-result-help space-y-2">
          <div className="text-terminal-green font-semibold">Available commands:</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-xs">
            {AVAILABLE_COMMANDS.map((c) => (
              <div key={c.cmd} className="flex items-baseline gap-2">
                <span className="text-terminal-blue font-semibold w-28 shrink-0">{c.cmd}</span>
                <span className="text-terminal-text-muted">{c.desc}</span>
              </div>
            ))}
          </div>
        </div>
      );
    } else if (lower.startsWith('theme')) {
      const parts = lower.split(' ');
      const themeName = parts[1];
      const valid = ['cyan', 'matrix', 'tokyo', 'amber', 'github'];
      if (themeName && valid.includes(themeName)) {
        document.documentElement.setAttribute('data-theme', themeName);
        localStorage.setItem('portfolio_terminal_theme', themeName);
        outputContent = (
          <div className="text-xs text-terminal-green">
            Theme updated to <span className="font-semibold text-terminal-blue">{themeName}</span>.
          </div>
        );
      } else {
        outputContent = (
          <div className="text-xs text-terminal-yellow">
            Usage: theme &lt;name&gt;. Available: <span className="text-terminal-green">cyan, matrix, tokyo, amber, github</span>
          </div>
        );
      }
    } else if (lower === 'whoami') {
      outputContent = (
        <div className="text-xs sm:text-sm space-y-1">
          <div className="text-terminal-green font-semibold text-sm">{personalInfo.fullName}</div>
          <div className="text-terminal-text font-medium">{personalInfo.title}</div>
          <div className="text-terminal-text-muted">{personalInfo.headline}</div>
        </div>
      );
    } else if (lower === 'ls' || lower === 'dir') {
      outputContent = (
        <div className="text-xs sm:text-sm flex flex-wrap gap-4 text-terminal-blue font-semibold">
          <span>about/</span>
          <span>skills/</span>
          <span>projects/</span>
          <span>experience/</span>
          <span>education/</span>
          <span>contact/</span>
        </div>
      );
    } else if (lower === 'resume') {
      outputContent = (
        <div className="text-xs text-terminal-green">
          Downloading resume: <a href={personalInfo.resumeUrl} download className="underline hover:text-white">Gunasekar_Resume.pdf</a>
        </div>
      );
      const a = document.createElement('a');
      a.href = personalInfo.resumeUrl;
      a.download = 'Gunasekar_Resume.pdf';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } else if (['about', 'skills', 'projects', 'experience', 'education', 'contact'].includes(lower)) {
      outputContent = (
        <div className="text-xs text-terminal-green">
          Navigating to <span className="text-terminal-blue font-semibold">{lower}/</span>...
        </div>
      );
      const el = document.getElementById(lower);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth' });
        }, 150);
      }
    } else if (lower.startsWith('cat ')) {
      const file = lower.slice(4).trim();
      if (file === 'about.md') {
        document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
        outputContent = <div className="text-xs text-terminal-green">Viewing about.md...</div>;
      } else if (file === 'experience.log') {
        document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
        outputContent = <div className="text-xs text-terminal-green">Viewing experience.log...</div>;
      } else if (file === 'education.txt') {
        document.getElementById('education')?.scrollIntoView({ behavior: 'smooth' });
        outputContent = <div className="text-xs text-terminal-green">Viewing education.txt...</div>;
      } else {
        outputContent = <div className="text-xs text-terminal-red">cat: {file}: No such file or directory</div>;
      }
    } else {
      outputContent = (
        <div className="text-xs text-terminal-red">
          command not found: {raw}. Type <span className="text-terminal-green font-semibold">help</span> to view available commands.
        </div>
      );
    }

    setHistory((prev) => [
      ...prev,
      {
        id: Date.now() + Math.random(),
        cmd: raw,
        output: outputContent,
      },
    ]);
    setInput('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      executeCommand(input);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const nextIdx = historyIndex === -1 ? cmdHistory.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(nextIdx);
      setInput(cmdHistory[nextIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (cmdHistory.length === 0 || historyIndex === -1) return;
      const nextIdx = historyIndex + 1;
      if (nextIdx >= cmdHistory.length) {
        setHistoryIndex(-1);
        setInput('');
      } else {
        setHistoryIndex(nextIdx);
        setInput(cmdHistory[nextIdx]);
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const current = input.trim().toLowerCase();
      if (!current) return;
      const match = AVAILABLE_COMMANDS.find((c) => c.cmd.startsWith(current));
      if (match) {
        setInput(match.cmd);
      }
    }
  };

  return (
    <div className="cli-interaction-box">
      {/* Interactive Command Log */}
      {history.length > 0 && (
        <div className="cli-history-log space-y-3 mb-5">
          {history.map((entry) => (
            <div key={entry.id} className="cli-history-entry space-y-1.5">
              <div className="term-prompt text-xs sm:text-sm m-0">
                <span className="term-prompt-prefix">
                  <span className="term-prompt-user">{personalInfo.user}</span>
                  <span className="term-prompt-at">@</span>
                  <span className="term-prompt-host">{personalInfo.host}</span>
                  <span className="term-prompt-symbol">:~$</span>
                </span>
                <span className="text-white font-medium">{entry.cmd}</span>
              </div>
              <div className="cli-history-output pl-4 border-l-2 border-terminal-border py-1">
                {entry.output}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Input Field Prompt */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          executeCommand(input);
        }}
        className="cli-input-form"
      >
        <div className="term-prompt text-xs sm:text-sm flex-1 items-center m-0">
          <span className="term-prompt-prefix">
            <span className="term-prompt-user">{personalInfo.user}</span>
            <span className="term-prompt-at">@</span>
            <span className="term-prompt-host">{personalInfo.host}</span>
            <span className="term-prompt-symbol">:~$</span>
          </span>
          <div className="cli-input-wrapper flex-1 ml-1 flex items-center">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="type 'help' or command..."
              className="cli-command-input"
              aria-label="Terminal command input"
              autoComplete="off"
              spellCheck="false"
            />
            <span className="term-cursor" aria-hidden="true" />
          </div>
        </div>

        <button
          type="submit"
          className="term-btn term-btn--sm term-btn--primary"
          title="Execute command"
        >
          <CornerDownLeft size={13} />
          <span className="hidden sm:inline">Enter</span>
        </button>
      </form>

      {/* Quick Clickable Suggestions */}
      <div className="cli-quick-pills mt-3 flex flex-wrap items-center gap-2 text-xs text-terminal-text-muted">
        <span className="text-terminal-text-muted select-none font-mono">Quick:</span>
        {['help', 'about', 'skills', 'projects', 'experience', 'education', 'contact', 'clear'].map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => executeCommand(c)}
            className="cli-quick-pill"
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CliPrompt;
