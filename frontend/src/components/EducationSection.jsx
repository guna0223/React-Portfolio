import React from 'react';
import { education } from '../data/portfolio';

export const EducationSection = () => {
  return (
    <div className="divide-y divide-ink-line">
      {education.map((edu) => (
        <article key={edu.id} className="py-4 first:pt-0 last:pb-0 space-y-1.5">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h3 className="text-sm sm:text-base font-bold text-ink">{edu.degree}</h3>
            <span className="text-xs text-ink-dim">[{edu.period}]</span>
          </div>
          <div className="text-xs sm:text-[13px]">
            <span className="text-ink font-medium">{edu.institution}</span>
            <span className="text-ink-muted"> — {edu.location}</span>
            <span className="text-ink-dim"> · </span>
            <span className="text-ink font-medium">{edu.grade}</span>
          </div>
          <p className="text-xs sm:text-[13px] text-ink-muted leading-relaxed max-w-3xl">
            {edu.description}
          </p>
        </article>
      ))}
    </div>
  );
};

export default EducationSection;
