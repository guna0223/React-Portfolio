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
    <div className="space-y-5 text-xs sm:text-[13.5px]">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
        <div className="md:col-span-8 space-y-4">
          <p className="text-ink leading-relaxed">
            {personalInfo.bio}
          </p>

          <dl className="space-y-1.5">
            {SPECS.map(([key, value]) => (
              <div key={key} className="flex flex-col sm:flex-row sm:gap-4">
                <dt className="text-ink-muted sm:w-28 shrink-0">{key}:</dt>
                <dd className={key === 'status' ? 'text-ink font-semibold' : 'text-ink'}>
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {personalInfo.avatar && (
          <figure className="md:col-span-4 md:justify-self-end">
            <div className="profile-frame w-40 sm:w-44 md:w-48 aspect-[3/4]">
              <img
                src={personalInfo.avatar}
                alt={personalInfo.fullName}
                loading="lazy"
              />
            </div>
            <figcaption className="text-[11px] text-ink-dim mt-1">
              {personalInfo.fullName} — {personalInfo.title}
            </figcaption>
          </figure>
        )}
      </div>

      <div className="space-y-2">
        <div className="text-xs text-ink font-semibold">## focus</div>
        <div className="space-y-1.5 text-xs sm:text-[13px]">
          {FOCUS.map(([num, title, desc]) => (
            <div key={num} className="flex gap-3">
              <span className="text-ink shrink-0 font-semibold">{num}.</span>
              <div>
                <span className="text-ink font-medium">{title}</span>
                <span className="text-ink-muted"> — {desc}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AboutSection;
