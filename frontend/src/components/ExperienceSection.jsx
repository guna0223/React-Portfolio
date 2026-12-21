import React from 'react';
import { experience } from '../data/portfolio';

export const ExperienceSection = () => {
  return (
    <div className="divide-y divide-ink-line">
      {experience.map((exp) => (
        <article key={exp.id} className="py-4 first:pt-0 last:pb-0 space-y-2.5">
          <div>
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-xs">
              <span className="text-ink-muted">[{exp.period}]</span>
              <span className="text-ink font-bold">{exp.status}</span>
            </div>
            <h3 className="text-sm sm:text-base font-bold text-ink mt-1">
              {exp.role}
              <span className="text-ink font-normal"> @ {exp.organization}</span>
            </h3>
            <div className="text-xs text-ink-dim">{exp.location}</div>
          </div>

          <p className="text-xs sm:text-[13px] text-ink-muted leading-relaxed max-w-3xl">
            {exp.summary}
          </p>

          {exp.points && (
            <ul className="space-y-1 text-xs sm:text-[13px] text-ink-muted">
              {exp.points.map((pt, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-ink shrink-0">-</span>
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
  );
};

export default ExperienceSection;
