import React, { useState, useRef } from 'react';
import { personalInfo } from '../data/portfolio';

const SECTION_IDS = ['about', 'skills', 'projects', 'experience', 'education', 'contact'];

const AVAILABLE_COMMANDS = [
  { cmd: 'help', desc: 'list available commands' },
  { cmd: 'whoami', desc: 'display identity' },
  { cmd: 'ls', desc: 'list directories' },
  { cmd: 'cd <dir>', desc: 'jump to section (cd ~ for home)' },
  { cmd: 'pwd', desc: 'print working directory' },
  { cmd: 'date', desc: 'show current date & time' },
  { cmd: 'uname -a', desc: 'system info' },
  { cmd: 'cat <file>', desc: 'about.md | experience.log | education.txt' },
  { cmd: 'resume', desc: 'download resume.pdf' },
  { cmd: 'clear', desc: 'clear output' },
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

    let output = null;

    if (lower === 'help') {
      output = (
        <div className="space-y-1 text-xs sm:text-[13px]">
          {AVAILABLE_COMMANDS.map((c) => (
            <div key={c.cmd} className="flex flex-wrap gap-x-4">
              <span className="text-terminal-green w-28 shrink-0">{c.cmd}</span>
              <span className="text-terminal-text-muted">{c.desc}</span>
            </div>
          ))}
        </div>
      );
    } else if (lower === 'whoami') {
      output = (
        <div className="text-xs sm:text-[13px] text-terminal-text">
          {personalInfo.fullName} — {personalInfo.title} ({personalInfo.location})
        </div>
      );
    } else if (lower === 'pwd') {
      output = (
        <div className="text-xs sm:text-[13px] text-terminal-green">
          /home/{personalInfo.user}/{personalInfo.host}
        </div>
      );
    } else if (lower === 'date') {
      output = (
        <div className="text-xs sm:text-[13px] text-terminal-text">
          {new Date().toString()}
        </div>
      );
    } else if (lower === 'uname -a') {
      output = (
        <div className="text-xs sm:text-[13px] text-terminal-text">
          Linux {personalInfo.host} 6.8.0-generic #1 SMP PREEMPT_DYNAMIC x86_64 GNU/Linux
        </div>
      );
    } else if (lower === 'uname') {
      output = <div className="text-xs sm:text-[13px] text-terminal-text">Linux</div>;
    } else if (lower === 'ls' || lower === 'dir') {
      output = (
        <div className="text-xs sm:text-[13px] flex flex-wrap gap-x-5 gap-y-1 text-terminal-green">
          {SECTION_IDS.map((s) => (
            <span key={s}>{s}/</span>
          ))}
        </div>
      );
    } else if (lower === 'cd' || lower.startsWith('cd ')) {
      const targetRaw = raw.slice(2).trim();
      const normalized = targetRaw
        .toLowerCase()
        .replace(/^~\//, '')
        .replace(/^\.\//, '')
        .replace(/\/+$/, '');

      if (
        !targetRaw ||
        targetRaw === '~' ||
        targetRaw === '~/' ||
        targetRaw === '/' ||
        targetRaw === '..' ||
        normalized === 'home'
      ) {
        output = <div className="text-xs sm:text-[13px] text-terminal-green">~</div>;
        setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 80);
      } else if (SECTION_IDS.includes(normalized)) {
        output = (
          <div className="text-xs sm:text-[13px] text-terminal-green">~/{normalized}</div>
        );
        setTimeout(() => {
          document.getElementById(normalized)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
      } else {
        output = (
          <div className="text-xs sm:text-[13px] text-terminal-text-muted">
            bash: cd: {targetRaw}: No such file or directory
          </div>
        );
      }
    } else if (lower === 'resume') {
      output = (
        <div className="text-xs sm:text-[13px] text-terminal-green">
          downloading{' '}
          <a href={personalInfo.resumeUrl} download="Gunasekar_Resume.pdf" className="underline">
            Gunasekar_Resume.pdf
          </a>
        </div>
      );
      const a = document.createElement('a');
      a.href = personalInfo.resumeUrl;
      a.download = 'Gunasekar_Resume.pdf';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } else if (SECTION_IDS.includes(lower)) {
      output = <div className="text-xs sm:text-[13px] text-terminal-green">→ {lower}/</div>;
      setTimeout(() => {
        document.getElementById(lower)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 80);
    } else if (lower.startsWith('cat ')) {
      const file = lower.slice(4).trim();
      const map = {
        'about.md': 'about',
        'experience.log': 'experience',
        'education.txt': 'education',
      };
      if (map[file]) {
        output = <div className="text-xs sm:text-[13px] text-terminal-green">→ {file}</div>;
        document.getElementById(map[file])?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        output = (
          <div className="text-xs sm:text-[13px] text-terminal-text-muted">
            cat: {file}: No such file or directory
          </div>
        );
      }
    } else {
      output = (
        <div className="text-xs sm:text-[13px] text-terminal-text-muted">
          bash: {raw}: command not found — type{' '}
          <span className="text-terminal-green">help</span>
        </div>
      );
    }

    setHistory((prev) => [
      ...prev.slice(-10),
      { id: Date.now() + Math.random(), cmd: raw, output },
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
      const next = historyIndex === -1 ? cmdHistory.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(next);
      setInput(cmdHistory[next]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (cmdHistory.length === 0 || historyIndex === -1) return;
      const next = historyIndex + 1;
      if (next >= cmdHistory.length) {
        setHistoryIndex(-1);
        setInput('');
      } else {
        setHistoryIndex(next);
        setInput(cmdHistory[next]);
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const current = input.trim().toLowerCase();
      if (!current) return;
      const match = AVAILABLE_COMMANDS.find((c) => c.cmd.startsWith(current));
      if (match) setInput(match.cmd.split(' ')[0]);
    }
  };

  return (
    <section
      className="term-section term-section--cli"
      aria-label="Interactive terminal prompt"
      onClick={() => inputRef.current?.focus()}
    >
      {history.length > 0 && (
        <div className="space-y-2.5 mb-3">
          {history.map((entry) => (
            <div key={entry.id} className="space-y-1">
              <div className="text-[13px]">
                <span className="term-prompt-user">{personalInfo.user}</span>
                <span className="term-prompt-at">@</span>
                <span className="term-prompt-host">{personalInfo.host}</span>
                <span className="term-prompt-symbol">:~$</span>
                <span className="text-terminal-text">{entry.cmd}</span>
              </div>
              <div className="pl-2 sm:pl-4">{entry.output}</div>
            </div>
          ))}
        </div>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          executeCommand(input);
        }}
        className="flex items-center gap-0.5 text-[13.5px]"
      >
        <span className="shrink-0">
          <span className="term-prompt-user hidden sm:inline">{personalInfo.user}</span>
          <span className="term-prompt-at hidden sm:inline">@</span>
          <span className="term-prompt-host hidden sm:inline">{personalInfo.host}</span>
          <span className="term-prompt-symbol">
            <span className="hidden sm:inline">:~</span>$
          </span>
        </span>
        <div className="flex-1 min-w-0 flex items-center">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="type 'help' (pwd, date, uname -a, cd projects, cd ~)"
            className="cli-input"
            aria-label="Terminal command input"
            autoComplete="off"
            spellCheck="false"
          />
          <span className="term-cursor" aria-hidden="true" />
        </div>
      </form>
    </section>
  );
};

export default CliPrompt;
