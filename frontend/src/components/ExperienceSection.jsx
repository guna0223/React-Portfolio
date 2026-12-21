import React from 'react';
import { personalInfo, experience } from '../data/portfolio';

export const ExperienceSection = () => {
  return (
    <section id="experience" className="term-section">
      <div className="term-prompt">
        <span className="term-prompt-user">{personalInfo.user}</span>
        <span className="term-prompt-at">@</span>
        <span className="term-prompt-host">{personalInfo.host}</span>
        <span className="term-prompt-symbol">:~$</span>
        <span className="term-prompt-cmd">cat experience.log</span>
      </div>

      <div className="divide-y divide-terminal-border pl-0 sm:pl-2">
        {experience.map((exp) => (
          <article key={exp.id} className="py-5 first:pt-0 last:pb-0 space-y-3">
            <div>
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-xs">
                <span className="text-terminal-text-muted">[{exp.period}]</span>
                <span className="text-terminal-green font-semibold">{exp.status}</span>
              </div>
              <h3 className="text-base font-bold text-terminal-text mt-1">
                {exp.role}
                <span className="text-terminal-green font-normal"> @ {exp.organization}</span>
              </h3>
              <div className="text-xs text-terminal-text-muted">{exp.location}</div>
            </div>

            <p className="text-xs sm:text-[13px] text-terminal-text-muted leading-relaxed max-w-3xl">
              {exp.summary}
            </p>

            {exp.points && (
              <ul className="space-y-1.5 text-xs sm:text-[13px] text-terminal-text-muted">
                {exp.points.map((pt, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-terminal-green shrink-0">-</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1">
              {exp.certificateUrl && (
                <a
                  href={exp.certificateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="term-link"
                >
                  certificate.pdf
                </a>
              )}
              {exp.liveUrl && (
                <a
                  href={exp.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="term-link term-link--accent"
                >
                  live site
                </a>
              )}
              {exp.github && (
                <a
                  href={exp.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="term-link"
                >
                  github
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default ExperienceSection;
