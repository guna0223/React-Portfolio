import React from 'react';
import { personalInfo, skillsTree } from '../data/portfolio';

export const SkillsSection = () => {
  return (
    <section id="skills" className="term-section">
      <div className="term-prompt">
        <span className="term-prompt-prefix">
          <span className="term-prompt-user">{personalInfo.user}</span>
          <span className="term-prompt-at">@</span>
          <span className="term-prompt-host">{personalInfo.host}</span>
          <span className="term-prompt-symbol">:~$</span>
        </span>
        <span className="term-prompt-cmd">tree skills/</span>
      </div>

      {/* Directory Tree Output with generous padding */}
      <div
        className="term-pre mt-5 mb-9 font-mono text-xs sm:text-sm"
        style={{ padding: '28px 32px' }}
      >
{`skills/
├── frontend/
│   ├── React
│   ├── JavaScript
│   ├── HTML5
│   ├── CSS3
│   └── Tailwind CSS
│
├── backend/
│   ├── Node.js
│   ├── Express.js
│   ├── Python
│   ├── Django
│   └── REST APIs
│
├── database/
│   ├── MongoDB
│   ├── MySQL
│   └── SQL
│
└── tools/
    ├── Git
    ├── GitHub
    ├── Docker
    ├── Linux
    └── VS Code`}
      </div>

      {/* Structured Category Cards with generous padding and border spacing */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
        {Object.entries(skillsTree).map(([category, items]) => (
          <div
            key={category}
            className="term-card"
            style={{ borderRadius: '7px', padding: '28px 26px' }}
          >
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-terminal-border">
              <span className="text-terminal-blue font-semibold text-xs uppercase tracking-wider font-mono">
                {category}/
              </span>
              <span className="text-terminal-text-muted text-xs font-mono bg-terminal-panel px-2.5 py-1 rounded border border-terminal-border">
                {items.length} items
              </span>
            </div>

            <ul className="space-y-3 text-xs sm:text-sm">
              {items.map((skill) => (
                <li key={skill} className="flex items-center gap-3 text-terminal-text py-1">
                  <span className="text-terminal-green select-none font-bold">▸</span>
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SkillsSection;
