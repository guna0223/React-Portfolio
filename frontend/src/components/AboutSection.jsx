import React from 'react';
import { personalInfo } from '../data/portfolio';

export const AboutSection = () => {
  return (
    <section id="about" className="term-section">
      <div className="term-prompt">
        <span className="term-prompt-prefix">
          <span className="term-prompt-user">{personalInfo.user}</span>
          <span className="term-prompt-at">@</span>
          <span className="term-prompt-host">{personalInfo.host}</span>
          <span className="term-prompt-symbol">:~$</span>
        </span>
        <span className="term-prompt-cmd">cat about.md</span>
      </div>

      <div
        className="term-card mt-5"
        style={{ borderRadius: '7px', padding: '34px 32px' }}
      >
        <div className="text-terminal-green font-semibold text-sm sm:text-base mb-5 font-mono">
          # Developer Profile & Architecture Background
        </div>

        <p className="text-terminal-text text-sm sm:text-base leading-relaxed mb-7">
          {personalInfo.bio}
        </p>

        {/* System Specs / Overview Table */}
        <div className="about-specs-grid grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8 text-xs sm:text-sm border-t border-terminal-border pt-6 mt-6">
          <div className="space-y-4">
            <div className="flex items-start">
              <span className="text-terminal-text-muted w-36 shrink-0 font-mono">Location:</span>
              <span className="text-terminal-text font-medium">{personalInfo.location}</span>
            </div>
            <div className="flex items-start">
              <span className="text-terminal-text-muted w-36 shrink-0 font-mono">Education:</span>
              <span className="text-terminal-text font-medium">B.Sc. in Computer Science (CGPA: 7.74)</span>
            </div>
            <div className="flex items-start">
              <span className="text-terminal-text-muted w-36 shrink-0 font-mono">Internship:</span>
              <span className="text-terminal-text font-medium">Full Stack Intern @ Draptor Technologies</span>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-start">
              <span className="text-terminal-text-muted w-36 shrink-0 font-mono">Primary Stack:</span>
              <span className="text-terminal-text font-medium">React, Node.js, Python, Django, MongoDB</span>
            </div>
            <div className="flex items-start">
              <span className="text-terminal-text-muted w-36 shrink-0 font-mono">Environment:</span>
              <span className="text-terminal-text font-medium">Linux VPS, Docker, Git, VS Code</span>
            </div>
            <div className="flex items-start">
              <span className="text-terminal-text-muted w-36 shrink-0 font-mono">Status:</span>
              <span className="text-terminal-green-bright font-semibold">● Available for Full-Time Roles</span>
            </div>
          </div>
        </div>

        {/* Core Principles */}
        <div className="mt-8 border-t border-terminal-border pt-7">
          <div className="text-terminal-blue font-semibold text-xs uppercase tracking-wider mb-5 font-mono">
            ## Core Focus Areas
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 text-xs sm:text-sm">
            <div
              className="term-subcard space-y-2.5"
              style={{ padding: '24px 26px', borderRadius: '7px' }}
            >
              <div className="text-white font-medium text-sm sm:text-base">01. Scalable Backend & APIs</div>
              <div className="text-terminal-text-muted leading-relaxed">
                Developing clean RESTful APIs with Node.js/Express and Django ORM, secure JWT auth, and optimized database queries.
              </div>
            </div>

            <div
              className="term-subcard space-y-2.5"
              style={{ padding: '24px 26px', borderRadius: '7px' }}
            >
              <div className="text-white font-medium text-sm sm:text-base">02. Responsive Frontend Systems</div>
              <div className="text-terminal-text-muted leading-relaxed">
                Building accessible, high-performance web applications using React, clean state management, and modern CSS.
              </div>
            </div>

            <div
              className="term-subcard space-y-2.5"
              style={{ padding: '24px 26px', borderRadius: '7px' }}
            >
              <div className="text-white font-medium text-sm sm:text-base">03. Real-Time WebSockets</div>
              <div className="text-terminal-text-muted leading-relaxed">
                Implementing event-driven live data streams and synchronized client states with Socket.IO.
              </div>
            </div>

            <div
              className="term-subcard space-y-2.5"
              style={{ padding: '24px 26px', borderRadius: '7px' }}
            >
              <div className="text-white font-medium text-sm sm:text-base">04. Containerization & Deployment</div>
              <div className="text-terminal-text-muted leading-relaxed">
                Deploying production services on Linux VPS environments with Docker, ensuring reliability and uptime.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
