import React from 'react';
import { ExternalLink, FileText } from 'lucide-react';
import { personalInfo, experience } from '../data/portfolio';

export const ExperienceSection = () => {
  return (
    <section id="experience" className="term-section">
      <div className="term-prompt">
        <span className="term-prompt-prefix">
          <span className="term-prompt-user">{personalInfo.user}</span>
          <span className="term-prompt-at">@</span>
          <span className="term-prompt-host">{personalInfo.host}</span>
          <span className="term-prompt-symbol">:~$</span>
        </span>
        <span className="term-prompt-cmd">cat experience.log</span>
      </div>

      <div className="space-y-8 mt-6">
        {experience.map((exp) => (
          <div
            key={exp.id}
            className="term-card"
            style={{ borderRadius: '7px', padding: '34px 32px' }}
          >
            {/* Log Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-terminal-border">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-terminal-text-muted text-xs font-mono">[{exp.period}]</span>
                <span className="text-terminal-green font-bold text-base sm:text-lg">{exp.role}</span>
              </div>
              <span className="text-xs font-mono px-3.5 py-1.5 rounded-[7px] border border-terminal-border bg-terminal-panel text-terminal-green-bright font-semibold">
                STATUS: {exp.status}
              </span>
            </div>

            {/* Organization & Location */}
            <div className="text-terminal-blue font-semibold text-xs sm:text-sm mb-4">
              {exp.organization} — <span className="text-terminal-text-muted font-normal">{exp.location}</span>
            </div>

            {/* Summary */}
            <p className="text-terminal-text text-xs sm:text-sm leading-relaxed mb-5">
              {exp.summary}
            </p>

            {/* Points List */}
            {exp.points && (
              <ul className="space-y-3 text-xs sm:text-sm text-terminal-text mb-6 pl-1">
                {exp.points.map((pt, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="text-terminal-green shrink-0 mt-1 font-bold">▸</span>
                    <span className="leading-relaxed">{pt}</span>
                  </li>
                ))}
              </ul>
            )}

            {/* Action Links with generous top border spacing */}
            <div className="flex flex-wrap items-center gap-3.5 pt-5 mt-6 border-t border-terminal-border">
              {exp.certificateUrl && (
                <a
                  href={exp.certificateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="term-btn term-btn--sm"
                  style={{ padding: '10px 18px' }}
                >
                  <FileText size={14} />
                  <span>View Internship Certificate (PDF)</span>
                </a>
              )}
              {exp.liveUrl && (
                <a
                  href={exp.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="term-btn term-btn--sm term-btn--primary"
                  style={{ padding: '10px 18px' }}
                >
                  <ExternalLink size={14} />
                  <span>Live Platform</span>
                </a>
              )}
              {exp.github && (
                <a
                  href={exp.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="term-btn term-btn--sm"
                  style={{ padding: '10px 18px' }}
                >
                  <ExternalLink size={14} />
                  <span>View GitHub Repos</span>
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ExperienceSection;
