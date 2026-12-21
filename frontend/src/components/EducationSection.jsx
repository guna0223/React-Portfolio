import React from 'react';
import { personalInfo, education } from '../data/portfolio';

export const EducationSection = () => {
  return (
    <section id="education" className="term-section">
      <div className="term-prompt">
        <span className="term-prompt-user">{personalInfo.user}</span>
        <span className="term-prompt-at">@</span>
        <span className="term-prompt-host">{personalInfo.host}</span>
        <span className="term-prompt-symbol">:~$</span>
        <span className="term-prompt-cmd">cat education.txt</span>
      </div>

      <div className="divide-y divide-terminal-border pl-0 sm:pl-2">
        {education.map((edu) => (
          <article key={edu.id} className="py-5 first:pt-0 last:pb-0 space-y-2">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-base font-bold text-terminal-text">{edu.degree}</h3>
              <span className="text-xs text-terminal-text-muted">[{edu.period}]</span>
            </div>
            <div className="text-xs sm:text-[13px]">
              <span className="text-terminal-green">{edu.institution}</span>
              <span className="text-terminal-text-muted"> — {edu.location}</span>
              <span className="text-terminal-text-muted"> · </span>
              <span className="text-terminal-text font-medium">{edu.grade}</span>
            </div>
            <p className="text-xs sm:text-[13px] text-terminal-text-muted leading-relaxed max-w-3xl">
              {edu.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default EducationSection;
