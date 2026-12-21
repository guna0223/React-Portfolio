import React, { useState, useRef, useEffect, useCallback } from 'react';
import { personalInfo } from '../data/portfolio';
import HomeSection from './HomeSection';
import AboutSection from './AboutSection';
import SkillsSection from './SkillsSection';
import ProjectsSection from './ProjectsSection';
import ExperienceSection from './ExperienceSection';
import EducationSection from './EducationSection';
import ContactSection from './ContactSection';

const ASCII_BANNER = ` ██████╗  ██╗   ██╗ ███╗   ██╗  █████╗  ███████╗ ███████╗ ██╗  ██╗  █████╗  ██████╗ 
██╔════╝  ██║   ██║ ████╗  ██║ ██╔══██╗ ██╔════╝ ██╔════╝ ██║ ██╔╝ ██╔══██╗ ██╔══██╗
██║  ███╗ ██║   ██║ ██╔██╗ ██║ ███████║ ███████╗ █████╗   █████╔╝  ███████║ ██████╔╝
██║   ██║ ██║   ██║ ██║╚██╗██║ ██╔══██║ ╚════██║ ██╔══╝   ██╔═██╗  ██╔══██║ ██╔══██╗
╚██████╔╝ ╚██████╔╝ ██║ ╚████║ ██║  ██║ ███████║ ███████╗ ██║  ██╗ ██║  ██║ ██║  ██║
 ╚═════╝   ╚═════╝  ╚═╝  ╚═══╝ ╚═╝  ╚═╝ ╚══════╝ ╚══════╝ ╚═╝  ╚═╝ ╚═╝  ╚═╝ ╚═╝  ╚═╝`;

const SECTION_IDS = ['about', 'skills', 'projects', 'experience', 'education', 'contact'];

const AVAILABLE_COMMANDS = [
  { cmd: 'whoami', desc: 'show profile & overview' },
  { cmd: 'about', desc: 'cat about.md — bio & focus' },
  { cmd: 'skills', desc: 'tree skills/ — tech stack' },
  { cmd: 'projects', desc: 'ls projects/ — built work' },
  { cmd: 'experience', desc: 'cat experience.log — work log' },
  { cmd: 'education', desc: 'cat education.txt — degrees' },
  { cmd: 'contact', desc: './contact.sh — reach out' },
  { cmd: 'cd <dir>', desc: 'enter section (cd ~ for home)' },
  { cmd: 'ls', desc: 'list files & directories' },
  { cmd: 'pwd', desc: 'print working directory' },
  { cmd: 'date', desc: 'show current date & time' },
  { cmd: 'uname -a', desc: 'system information' },
  { cmd: 'resume', desc: 'download resume.pdf' },
  { cmd: 'help', desc: 'show this help list' },
  { cmd: 'clear', desc: 'clear terminal screen' },
];

const QUICK_COMMANDS = [
  'whoami',
  'about',
  'skills',
  'projects',
  'experience',
  'education',
  'contact',
  'help',
  'clear',
];

export const CliPrompt = ({ externalCommand, onCommandHandled, onSectionChange }) => {
  const [input, setInput] = useState('');
  const [cwd, setCwd] = useState('~');
  const [history, setHistory] = useState([]);
  const [cmdHistory, setCmdHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  const inputRef = useRef(null);
  const endRef = useRef(null);
  const idRef = useRef(1);
  const runRef = useRef(() => {});

  const runCommand = useCallback((cmd) => {
    runRef.current(cmd);
  }, []);

  const formatPromptPath = useCallback((dir) => (dir === '~' ? '~' : `~/${dir}`), []);

  const executeCommand = useCallback(
    (cmdStr) => {
      const raw = cmdStr.trim();
      if (!raw) return;

      const lower = raw.toLowerCase();
      setCmdHistory((prev) => [...prev, raw]);
      setHistoryIndex(-1);

      if (lower === 'clear' || lower === 'cls') {
        setHistory([]);
        setInput('');
        if (onSectionChange) onSectionChange('home');
        setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 30);
        return;
      }

      const usedCwd = cwd;
      let output = null;
      let nextSection = null;

      if (lower === 'help') {
        output = (
          <div className="space-y-1.5 text-xs sm:text-[13px]">
            <div className="text-ink-muted mb-2">Available commands (click any to run):</div>
            {AVAILABLE_COMMANDS.map((c) => {
              const runnable = c.cmd.split(' ')[0];
              const isArg = c.cmd.includes('<');
              return (
                <div key={c.cmd} className="flex flex-wrap gap-x-4 items-baseline">
                  {isArg ? (
                    <span className="text-ink font-semibold w-28 shrink-0">{c.cmd}</span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => runCommand(c.cmd)}
                      className="text-ink font-semibold w-28 shrink-0 text-left hover:underline"
                    >
                      {runnable}
                    </button>
                  )}
                  <span className="text-ink-muted">{c.desc}</span>
                </div>
              );
            })}
          </div>
        );
      } else if (lower === 'whoami') {
        nextSection = 'whoami';
        output = <HomeSection onRunCommand={runCommand} />;
      } else if (lower === 'about' || lower === 'cat about.md') {
        nextSection = 'about';
        output = <AboutSection />;
      } else if (lower === 'skills' || lower === 'tree' || lower === 'tree skills' || lower === 'tree skills/') {
        nextSection = 'skills';
        output = <SkillsSection />;
      } else if (
        lower === 'projects' ||
        lower === 'ls projects' ||
        lower === 'ls projects/' ||
        lower === 'ls -la projects/'
      ) {
        nextSection = 'projects';
        output = <ProjectsSection />;
      } else if (lower === 'experience' || lower === 'cat experience.log') {
        nextSection = 'experience';
        output = <ExperienceSection />;
      } else if (lower === 'education' || lower === 'cat education.txt') {
        nextSection = 'education';
        output = <EducationSection />;
      } else if (lower === 'contact' || lower === './contact.sh') {
        nextSection = 'contact';
        output = <ContactSection />;
      } else if (lower === 'ls' || lower === 'ls -la' || lower === 'dir') {
        const items = [
          { label: 'about.md', cmd: 'cat about.md', isDir: false },
          { label: 'skills/', cmd: 'tree skills/', isDir: true },
          { label: 'projects/', cmd: 'ls projects/', isDir: true },
          { label: 'experience.log', cmd: 'cat experience.log', isDir: false },
          { label: 'education.txt', cmd: 'cat education.txt', isDir: false },
          { label: 'contact.sh', cmd: './contact.sh', isDir: false },
          { label: 'resume.pdf', cmd: 'resume', isDir: false },
        ];
        output = (
          <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-xs sm:text-[13px]">
            {items.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => runCommand(item.cmd)}
                className={
                  item.isDir
                    ? 'text-ink font-bold hover:underline'
                    : 'text-ink hover:text-ink hover:underline'
                }
              >
                {item.label}
              </button>
            ))}
          </div>
        );
      } else if (lower === 'pwd') {
        const path =
          cwd === '~'
            ? `/home/${personalInfo.user}/${personalInfo.host}`
            : `/home/${personalInfo.user}/${personalInfo.host}/${cwd}`;
        output = <div className="text-xs sm:text-[13px] text-ink font-medium">{path}</div>;
      } else if (lower === 'date') {
        const istDate = new Date().toLocaleString('en-IN', {
          timeZone: 'Asia/Kolkata',
          weekday: 'short',
          day: '2-digit',
          month: 'short',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        }).replace(/\b(am|pm)\b/i, (m) => m.toUpperCase());
        output = <div className="text-xs sm:text-[13px] text-ink">{istDate} IST</div>;
      } else if (lower === 'uname -a') {
        output = (
          <div className="text-xs sm:text-[13px] text-ink">
            Linux {personalInfo.host} 6.8.0-generic #1 SMP PREEMPT_DYNAMIC x86_64 GNU/Linux
          </div>
        );
      } else if (lower === 'uname') {
        output = <div className="text-xs sm:text-[13px] text-ink">Linux</div>;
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
          setCwd('~');
          nextSection = 'home';
          output = (
            <div className="text-xs sm:text-[13px] text-ink-muted">
              changed directory to <span className="text-ink font-semibold">~</span>
            </div>
          );
        } else if (SECTION_IDS.includes(normalized)) {
          setCwd(normalized);
          nextSection = normalized;
          const sectionMap = {
            about: <AboutSection />,
            skills: <SkillsSection />,
            projects: <ProjectsSection />,
            experience: <ExperienceSection />,
            education: <EducationSection />,
            contact: <ContactSection />,
          };
          output = sectionMap[normalized];
        } else {
          output = (
            <div className="text-xs sm:text-[13px] text-ink-muted">
              bash: cd: <span className="text-ink">{targetRaw}</span>: No such file or directory
            </div>
          );
        }
      } else if (lower === 'resume') {
        output = (
          <div className="text-xs sm:text-[13px] text-ink">
            downloading{' '}
            <a
              href={personalInfo.resumeUrl}
              download="Gunasekar_Resume.pdf"
              className="underline text-ink hover:text-ink"
            >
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
      } else if (lower.startsWith('cat ')) {
        const file = lower.slice(4).trim();
        output = (
          <div className="text-xs sm:text-[13px] text-ink-muted">
            cat: <span className="text-ink">{file}</span>: No such file or directory
          </div>
        );
      } else if (lower === 'exit' || lower === 'exit 0') {
        output = (
          <div className="text-xs sm:text-[13px] text-ink-muted">
            [session closed] — type <span className="text-ink">whoami</span> or{' '}
            <span className="text-ink">help</span> to continue.
          </div>
        );
      } else {
        output = (
          <div className="text-xs sm:text-[13px] text-ink-muted">
            bash: <span className="text-ink">{raw}</span>: command not found — type{' '}
            <button
              type="button"
              onClick={() => runCommand('help')}
              className="text-ink underline"
            >
              help
            </button>{' '}
            for available commands.
          </div>
        );
      }

      if (nextSection && onSectionChange) {
        onSectionChange(nextSection);
      }

      const id = idRef.current++;
      setHistory((prev) => [
        ...prev,
        { id, cmd: raw, path: formatPromptPath(usedCwd), output },
      ]);
      setInput('');
    },
    [cwd, formatPromptPath, onSectionChange, runCommand]
  );

  useEffect(() => {
    runRef.current = executeCommand;
  }, [executeCommand]);

  // Trigger command from top bar or Ctrl+B shortcut
  useEffect(() => {
    if (!externalCommand) return;
    executeCommand(externalCommand.cmd);
    if (onCommandHandled) onCommandHandled();
  }, [externalCommand, executeCommand, onCommandHandled]);

  // Smoothly scroll newest command into view when history updates
  useEffect(() => {
    if (history.length === 0) return;
    const lastId = history[history.length - 1].id;
    const el = document.getElementById(`cmd-entry-${lastId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [history]);

  // Focus input on first mount
  useEffect(() => {
    inputRef.current?.focus({ preventScroll: true });
  }, []);

  const handleContainerClick = (e) => {
    if (window.getSelection()?.toString()) return;
    const tag = e.target.tagName;
    if (['INPUT', 'TEXTAREA', 'BUTTON', 'A', 'SELECT', 'LABEL'].includes(tag)) return;
    if (e.target.closest('button, a, form')) return;
    inputRef.current?.focus();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      executeCommand(input);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const next =
        historyIndex === -1 ? cmdHistory.length - 1 : Math.max(0, historyIndex - 1);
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

      if (current.startsWith('cd ')) {
        const prefix = current.slice(3);
        const match = [...SECTION_IDS, '~', 'home'].find((d) => d.startsWith(prefix));
        if (match) setInput(`cd ${match}`);
        return;
      }

      if (current.startsWith('cat ')) {
        const prefix = current.slice(4);
        const match = ['about.md', 'experience.log', 'education.txt'].find((f) =>
          f.startsWith(prefix)
        );
        if (match) setInput(`cat ${match}`);
        return;
      }

      const match = AVAILABLE_COMMANDS.find((c) => c.cmd.startsWith(current));
      if (match) setInput(match.cmd.split(' ')[0]);
    }
  };

  const currentPromptPath = formatPromptPath(cwd);

  return (
    <main className="term-shell" role="main" onClick={handleContainerClick}>
      {/* Banner & minimal boot message */}
      <header className="mb-5 flex flex-col sm:flex-row items-start sm:justify-between gap-4 sm:gap-6">
        <div className="flex-1 min-w-0">
          <div className="ascii-banner-wrap" aria-hidden="true">
            <pre className="ascii-banner">{ASCII_BANNER}</pre>
          </div>

          <p className="text-xs sm:text-[13.5px] text-ink-muted leading-relaxed">
            Welcome to <span className="text-ink font-semibold">{personalInfo.fullName}</span>
            &apos;s interactive terminal. Type{' '}
            <button
              type="button"
              onClick={() => executeCommand('whoami')}
              className="text-ink font-semibold hover:underline"
            >
              whoami
            </button>{' '}
            to start or{' '}
            <button
              type="button"
              onClick={() => executeCommand('help')}
              className="text-ink font-semibold hover:underline"
            >
              help
            </button>{' '}
            for all commands.
          </p>

          <div className="flex flex-wrap gap-1.5 mt-4">
            {QUICK_COMMANDS.map((cmd) => (
              <button
                key={cmd}
                type="button"
                onClick={() => executeCommand(cmd)}
                className="term-cmd-pill"
              >
                {cmd}
              </button>
            ))}
          </div>
        </div>

        {personalInfo.avatar && (
          <figure className="shrink-0 sm:text-right">
            <div className="profile-frame w-28 sm:w-32 md:w-40 aspect-[3/4]">
              <img
                src={personalInfo.avatar}
                alt={personalInfo.fullName}
              />
            </div>
            <figcaption className="text-[11px] text-ink-dim mt-1">
              ~/profile.jpg
            </figcaption>
          </figure>
        )}
      </header>

      {/* Command Output Scrollback */}
      <div>
        {history.map((entry) => (
          <div key={entry.id} id={`cmd-entry-${entry.id}`} className="term-entry">
            <div className="term-prompt-line">
              <span className="term-prompt-user">{personalInfo.user}</span>
              <span className="term-prompt-at">@</span>
              <span className="term-prompt-host">{personalInfo.host}</span>
              <span className="term-prompt-sep">:</span>
              <span className="term-prompt-path">{entry.path}</span>
              <span className="term-prompt-symbol">$</span>
              <span className="text-ink font-semibold">{entry.cmd}</span>
            </div>
            <div className="term-output">{entry.output}</div>
          </div>
        ))}
      </div>

      {/* Live Active Input Prompt */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          executeCommand(input);
        }}
        className="term-input-row flex items-center gap-0.5 text-[13.5px]"
      >
        <span className="shrink-0">
          <span className="term-prompt-user hidden sm:inline">{personalInfo.user}</span>
          <span className="term-prompt-at hidden sm:inline">@</span>
          <span className="term-prompt-host hidden sm:inline">{personalInfo.host}</span>
          <span className="term-prompt-sep hidden sm:inline">:</span>
          <span className="term-prompt-path hidden sm:inline">{currentPromptPath}</span>
          <span className="term-prompt-symbol ml-0 sm:ml-0.5">$</span>
        </span>
        <div className="flex-1 min-w-0 flex items-center">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="type whoami, help, ls, projects, pwd, date, uname -a..."
            className="cli-input"
            aria-label="Terminal command input"
            autoComplete="off"
            spellCheck="false"
          />
          <span className="term-cursor" aria-hidden="true" />
        </div>
      </form>

      <div ref={endRef} />
    </main>
  );
};

export default CliPrompt;
