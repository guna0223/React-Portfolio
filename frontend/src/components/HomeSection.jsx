import React from 'react';
import { personalInfo } from '../data/portfolio';

const ASCII_BANNER = ` ██████╗  ██╗   ██╗ ███╗   ██╗  █████╗  ███████╗ ███████╗ ██╗  ██╗  █████╗  ██████╗ 
██╔════╝  ██║   ██║ ████╗  ██║ ██╔══██╗ ██╔════╝ ██╔════╝ ██║ ██╔╝ ██╔══██╗ ██╔══██╗
██║  ███╗ ██║   ██║ ██╔██╗ ██║ ███████║ ███████╗ █████╗   █████╔╝  ███████║ ██████╔╝
██║   ██║ ██║   ██║ ██║╚██╗██║ ██╔══██║ ╚════██║ ██╔══╝   ██╔═██╗  ██╔══██║ ██╔══██╗
╚██████╔╝ ╚██████╔╝ ██║ ╚████║ ██║  ██║ ███████║ ███████╗ ██║  ██╗ ██║  ██║ ██║  ██║
 ╚═════╝   ╚═════╝  ╚═╝  ╚═══╝ ╚═╝  ╚═╝ ╚══════╝ ╚══════╝ ╚═╝  ╚═╝ ╚═╝  ╚═╝ ╚═╝  ╚═╝`;

const DIRS = ['about', 'skills', 'projects', 'experience', 'education', 'contact'];

export const HomeSection = () => {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="home" className="term-section term-section--hero">
      <div className="ascii-banner-wrap" aria-hidden="true">
        <pre className="ascii-banner">{ASCII_BANNER}</pre>
      </div>

      <div className="term-prompt">
        <span className="term-prompt-user">{personalInfo.user}</span>
        <span className="term-prompt-at">@</span>
        <span className="term-prompt-host">{personalInfo.host}</span>
        <span className="term-prompt-symbol">:~$</span>
        <span className="term-prompt-cmd">whoami</span>
      </div>

      <div className="space-y-2 mb-7 pl-0 sm:pl-2">
        <h1 className="text-2xl sm:text-3xl font-bold text-terminal-text tracking-tight">
          {personalInfo.fullName}
        </h1>
        <p className="text-sm sm:text-base text-terminal-green">
          {personalInfo.title}
          <span className="text-terminal-text-muted"> — {personalInfo.location}</span>
        </p>
        <p className="text-sm text-terminal-text-muted max-w-2xl leading-relaxed pt-1">
          {personalInfo.headline}
        </p>
      </div>

      <div className="term-prompt mb-2.5">
        <span className="term-prompt-user">{personalInfo.user}</span>
        <span className="term-prompt-at">@</span>
        <span className="term-prompt-host">{personalInfo.host}</span>
        <span className="term-prompt-symbol">:~$</span>
        <span className="term-prompt-cmd">ls</span>
      </div>

      <div className="flex flex-wrap gap-x-6 gap-y-2 mb-7 pl-0 sm:pl-2 text-sm">
        {DIRS.map((dir) => (
          <button
            key={dir}
            type="button"
            onClick={() => scrollTo(dir)}
            className="text-terminal-green hover:underline font-medium"
          >
            {dir}/
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pl-0 sm:pl-2">
        <button
          type="button"
          onClick={() => scrollTo('projects')}
          className="term-link term-link--accent"
        >
          view projects
        </button>
        <button
          type="button"
          onClick={() => scrollTo('contact')}
          className="term-link"
        >
          contact
        </button>
        <a
          href={personalInfo.resumeUrl}
          download="Gunasekar_Resume.pdf"
          className="term-link"
        >
          resume.pdf
        </a>
      </div>
    </section>
  );
};

export default HomeSection;
