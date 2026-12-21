import React from 'react';
import { personalInfo, skillsTree } from '../data/portfolio';

export const SkillsSection = () => {
  const entries = Object.entries(skillsTree);
  const totalSkills = entries.reduce((sum, [, items]) => sum + items.length, 0);

  const treeLines = entries.map(([category, items], catIdx) => {
    const isLastCat = catIdx === entries.length - 1;
    const branch = isLastCat ? '└── ' : '├── ';
    const childPrefix = isLastCat ? '    ' : '│   ';
    const itemLines = items.map((skill, idx) => {
      const leaf = idx === items.length - 1 ? '└── ' : '├── ';
      return `${childPrefix}${leaf}${skill}`;
    });
    return [`${branch}${category}/`, ...itemLines].join('\n');
  });

  const treeOutput = `skills/\n${treeLines.join('\n│\n')}\n\n${entries.length} directories, ${totalSkills} skills`;

  return (
    <section id="skills" className="term-section">
      <div className="term-prompt">
        <span className="term-prompt-user">{personalInfo.user}</span>
        <span className="term-prompt-at">@</span>
        <span className="term-prompt-host">{personalInfo.host}</span>
        <span className="term-prompt-symbol">:~$</span>
        <span className="term-prompt-cmd">tree skills/</span>
      </div>

      <pre className="term-pre pl-0 sm:pl-2">{treeOutput}</pre>
    </section>
  );
};

export default SkillsSection;
