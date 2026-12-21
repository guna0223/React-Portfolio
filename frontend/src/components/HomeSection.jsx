import React from 'react';
import { Folder, Download } from 'lucide-react';
import { personalInfo } from '../data/portfolio';

export const HomeSection = () => {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="term-section pt-2">
      {/* 1. whoami command */}
      <div className="term-prompt">
        <span className="term-prompt-prefix">
          <span className="term-prompt-user">{personalInfo.user}</span>
          <span className="term-prompt-at">@</span>
          <span className="term-prompt-host">{personalInfo.host}</span>
          <span className="term-prompt-symbol">:~$</span>
        </span>
        <span className="term-prompt-cmd">whoami</span>
      </div>

      <div className="home-profile-block mb-9 pl-2 sm:pl-4">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          {personalInfo.fullName}
        </h1>
        <div className="text-terminal-green font-semibold text-base sm:text-lg mt-2 font-mono">
          {personalInfo.title}
        </div>
        <p className="text-terminal-text-muted mt-4 max-w-2xl text-sm sm:text-base leading-relaxed">
          {personalInfo.headline}
        </p>
      </div>

      {/* 2. ls command */}
      <div className="term-prompt">
        <span className="term-prompt-prefix">
          <span className="term-prompt-user">{personalInfo.user}</span>
          <span className="term-prompt-at">@</span>
          <span className="term-prompt-host">{personalInfo.host}</span>
          <span className="term-prompt-symbol">:~$</span>
        </span>
        <span className="term-prompt-cmd">ls</span>
      </div>

      <div className="home-directories-grid mb-9 pl-2 sm:pl-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3.5 sm:gap-4 text-xs sm:text-sm">
          {[
            { id: 'about', name: 'about/' },
            { id: 'skills', name: 'skills/' },
            { id: 'projects', name: 'projects/' },
            { id: 'experience', name: 'experience/' },
            { id: 'education', name: 'education/' },
            { id: 'contact', name: 'contact/' },
          ].map((dir) => (
            <button
              key={dir.id}
              type="button"
              onClick={() => scrollTo(dir.id)}
              className="term-dir-item flex items-center gap-2.5 p-3.5 rounded-[7px] border border-terminal-border bg-terminal-panel hover:border-terminal-blue text-terminal-blue font-semibold text-left transition-colors"
              style={{ padding: '14px 18px' }}
            >
              <Folder size={15} className="text-terminal-blue shrink-0" />
              <span>{dir.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 3. CTA Buttons */}
      <div className="home-cta-actions flex flex-wrap items-center gap-4 sm:gap-5 pl-2 sm:pl-4 pt-3">
        <button
          type="button"
          onClick={() => scrollTo('projects')}
          className="term-btn term-btn--primary"
          style={{ padding: '13px 26px', fontSize: '14px' }}
        >
          [ View Projects ]
        </button>

        <button
          type="button"
          onClick={() => scrollTo('contact')}
          className="term-btn"
          style={{ padding: '13px 26px', fontSize: '14px' }}
        >
          [ Contact ]
        </button>

        <a
          href={personalInfo.resumeUrl}
          download="Gunasekar_Resume.pdf"
          className="term-btn term-btn--blue"
          style={{ padding: '13px 26px', fontSize: '14px' }}
        >
          <Download size={15} />
          [ Resume ]
        </a>
      </div>
    </section>
  );
};

export default HomeSection;
