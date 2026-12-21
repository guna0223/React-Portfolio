import React from 'react';
import { personalInfo } from '../data/portfolio';

export const HomeSection = ({ onRunCommand }) => {
  const run = (cmd) => {
    if (onRunCommand) onRunCommand(cmd);
  };

  return (
    <div className="space-y-3 text-xs sm:text-[13.5px]">
      <div>
        <div className="text-xl sm:text-2xl font-bold text-ink tracking-tight">
          {personalInfo.fullName}
        </div>
        <div className="text-ink font-semibold mt-0.5">
          {personalInfo.title}
          <span className="text-ink-muted font-normal"> — {personalInfo.location}</span>
        </div>
      </div>

      <p className="text-ink-muted max-w-2xl leading-relaxed">
        {personalInfo.headline}
      </p>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1">
        <button type="button" onClick={() => run('about')} className="term-link">
          about
        </button>
        <button type="button" onClick={() => run('skills')} className="term-link">
          skills
        </button>
        <button type="button" onClick={() => run('projects')} className="term-link term-link--accent">
          projects
        </button>
        <button type="button" onClick={() => run('experience')} className="term-link">
          experience
        </button>
        <button type="button" onClick={() => run('education')} className="term-link">
          education
        </button>
        <button type="button" onClick={() => run('contact')} className="term-link">
          contact
        </button>
      </div>
    </div>
  );
};

export default HomeSection;
