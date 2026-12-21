import React from 'react';
import { personalInfo } from '../data/portfolio';

const SPECS = [
  ['location', personalInfo.location],
  ['education', 'B.Sc. in Computer Science (CGPA: 7.74)'],
  ['internship', 'Full Stack Intern @ Draptor Technologies'],
  ['stack', 'React, Node.js, Python, Django, MongoDB'],
  ['env', 'Linux VPS, Docker, Git, VS Code'],
  ['status', 'Available for Full-Time Roles'],
];

const FOCUS = [
  ['01', 'Scalable Backend & APIs', 'RESTful APIs with Node.js/Express and Django ORM, JWT auth, and optimized queries.'],
  ['02', 'Responsive Frontend Systems', 'Accessible, fast web apps with React, clean state management, and modern CSS.'],
  ['03', 'Real-Time WebSockets', 'Event-driven live streams and synchronized client states with Socket.IO.'],
  ['04', 'Containerization & Deployment', 'Production services on Linux VPS with Docker for reliable uptime.'],
];

export const AboutSection = () => {
  return (
    <section id="about" className="term-section">
      <div className="term-prompt">
        <span className="term-prompt-user">{personalInfo.user}</span>
        <span className="term-prompt-at">@</span>
        <span className="term-prompt-host">{personalInfo.host}</span>
        <span className="term-prompt-symbol">:~$</span>
        <span className="term-prompt-cmd">cat about.md</span>
      </div>

      <div className="space-y-6 pl-0 sm:pl-2">
        <p className="text-sm text-terminal-text leading-relaxed max-w-3xl">
          {personalInfo.bio}
        </p>

        <dl className="space-y-1.5 text-xs sm:text-[13px] pt-2">
          {SPECS.map(([key, value]) => (
            <div key={key} className="flex flex-col sm:flex-row sm:gap-4">
              <dt className="text-terminal-text-muted sm:w-28 shrink-0">{key}:</dt>
              <dd className={key === 'status' ? 'text-terminal-green font-medium' : 'text-terminal-text'}>
                {value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="pt-2 space-y-2.5">
          <div className="text-xs text-terminal-text-muted">## focus</div>
          <div className="space-y-2 text-xs sm:text-[13px]">
            {FOCUS.map(([num, title, desc]) => (
              <div key={num} className="flex gap-3">
                <span className="text-terminal-green shrink-0">{num}.</span>
                <div>
                  <span className="text-terminal-text font-medium">{title}</span>
                  <span className="text-terminal-text-muted"> — {desc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
