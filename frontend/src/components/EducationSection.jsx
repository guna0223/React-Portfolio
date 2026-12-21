import React from 'react';
import { Calendar, Bookmark } from 'lucide-react';
import { personalInfo, education } from '../data/portfolio';

export const EducationSection = () => {
  return (
    <section id="education" className="term-section">
      <div className="term-prompt">
        <span className="term-prompt-prefix">
          <span className="term-prompt-user">{personalInfo.user}</span>
          <span className="term-prompt-at">@</span>
          <span className="term-prompt-host">{personalInfo.host}</span>
          <span className="term-prompt-symbol">:~$</span>
        </span>
        <span className="term-prompt-cmd">cat education.txt</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 mt-6">
        {education.map((edu) => (
          <div
            key={edu.id}
            className="term-card flex flex-col justify-between"
            style={{ borderRadius: '7px', padding: '34px 32px' }}
          >
            <div>
              {/* Header with Title & Year Badge */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 mb-5 border-b border-terminal-border">
                <div className="space-y-1.5">
                  <h3 className="text-terminal-green font-bold text-base sm:text-lg tracking-tight">
                    {edu.degree}
                  </h3>
                  <div className="text-terminal-blue text-xs sm:text-sm font-medium">
                    {edu.institution} — <span className="text-terminal-text-muted">{edu.location}</span>
                  </div>
                </div>

                <span className="inline-flex items-center gap-2 self-start text-xs font-mono px-3.5 py-1.5 rounded-[7px] border border-terminal-border bg-terminal-panel text-terminal-text-muted whitespace-nowrap">
                  <Calendar size={12} className="text-terminal-blue" />
                  <span>{edu.period}</span>
                </span>
              </div>

              {/* Score / Status Box with generous padding */}
              <div
                className="flex items-center gap-2.5 rounded-[7px] bg-terminal-panel border border-terminal-border my-5"
                style={{ padding: '16px 20px' }}
              >
                <Bookmark size={15} className="text-terminal-green shrink-0" />
                <span className="text-terminal-text-muted text-xs sm:text-sm">Score / Status:</span>
                <span className="text-terminal-green-bright font-mono text-xs sm:text-sm font-semibold">
                  {edu.grade}
                </span>
              </div>

              {/* Description */}
              <p className="text-terminal-text text-xs sm:text-sm leading-relaxed mt-4">
                {edu.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default EducationSection;
