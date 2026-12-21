import React, { useState } from 'react';
import { ExternalLink, Layers, Check } from 'lucide-react';
import { GithubIcon } from './Icons';
import { personalInfo, projects } from '../data/portfolio';

const FILTER_TAGS = [
  { id: 'all', label: 'all/' },
  { id: 'MERN Stack', label: 'mern/' },
  { id: 'Django / Python', label: 'django/' },
  { id: 'React Application', label: 'react/' },
  { id: 'Client Project', label: 'client/' },
];

export const ProjectsSection = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredProjects = projects.filter((p) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'MERN Stack') return p.category.includes('MERN');
    if (activeFilter === 'Django / Python') return p.category.includes('Django');
    if (activeFilter === 'React Application') return p.category.includes('React');
    if (activeFilter === 'Client Project') return p.category.includes('Client');
    return true;
  });

  return (
    <section id="projects" className="term-section">
      {/* 1. Terminal Prompt */}
      <div className="term-prompt">
        <span className="term-prompt-prefix">
          <span className="term-prompt-user">{personalInfo.user}</span>
          <span className="term-prompt-at">@</span>
          <span className="term-prompt-host">{personalInfo.host}</span>
          <span className="term-prompt-symbol">:~$</span>
        </span>
        <span className="term-prompt-cmd">ls projects/</span>
      </div>

      {/* Directory listing summary with generous padding */}
      <div
        className="term-card mb-8 mt-5"
        style={{ borderRadius: '7px', padding: '26px 30px' }}
      >
        <div className="text-terminal-text-muted text-xs font-mono mb-4">Directory index:</div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5 text-xs sm:text-sm font-mono">
          {projects.map((p) => (
            <div key={p.id} className="flex items-center gap-2.5 text-terminal-text">
              <span className="text-terminal-green font-semibold">{p.id}</span>
              <a
                href={`#project-${p.slug}`}
                className="text-terminal-blue hover:underline truncate"
              >
                {p.name}
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-3 mb-9 text-xs">
        <span className="text-terminal-text-muted font-mono">Filter:</span>
        {FILTER_TAGS.map((tag) => (
          <button
            key={tag.id}
            type="button"
            onClick={() => setActiveFilter(tag.id)}
            className={`term-btn term-btn--sm ${activeFilter === tag.id ? 'term-btn--primary' : ''}`}
            style={{ padding: '8px 16px' }}
          >
            {tag.label}
          </button>
        ))}
        <span className="text-terminal-text-muted ml-auto font-mono text-xs hidden sm:inline">
          Showing {filteredProjects.length} of {projects.length}
        </span>
      </div>

      {/* Project Cards Grid with generous border space */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            id={`project-${project.slug}`}
            className="term-card flex flex-col justify-between"
            style={{ borderRadius: '7px', padding: '32px 30px' }}
          >
            <div>
              {/* Card Title & Directory Header */}
              <div className="flex items-start justify-between gap-4 pb-5 mb-5 border-b border-terminal-border">
                <div>
                  <div className="text-terminal-green font-mono text-sm sm:text-base font-semibold flex items-center gap-2">
                    <span className="text-terminal-text-muted font-normal">{project.id}</span>
                    <span>{project.name}</span>
                  </div>
                  <div className="text-terminal-text-muted text-xs sm:text-sm mt-1.5">
                    {project.subtitle}
                  </div>
                </div>
                <span className="text-[11px] font-mono px-3.5 py-1.5 rounded-[7px] border border-terminal-border bg-terminal-panel text-terminal-blue whitespace-nowrap">
                  {project.category}
                </span>
              </div>

              {/* Project Image with generous margin */}
              {project.image && (
                <div className="mb-6 overflow-hidden border border-terminal-border rounded-[7px] bg-terminal-panel">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-52 sm:h-56 object-cover object-top hover:scale-[1.01] transition-transform duration-200"
                  />
                </div>
              )}

              {/* Description */}
              <p className="text-terminal-text text-xs sm:text-sm leading-relaxed mb-6">
                {project.description}
              </p>

              {/* Stack */}
              <div className="mb-6">
                <div className="text-terminal-text-muted text-xs font-semibold uppercase mb-3 flex items-center gap-2 font-mono">
                  <Layers size={13} className="text-terminal-blue" />
                  <span>Stack:</span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {project.stack.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 text-xs font-mono rounded-[7px] border border-terminal-border bg-terminal-panel text-terminal-text"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Features List with generous top spacing */}
              {project.features && project.features.length > 0 && (
                <div className="pt-5 mt-6 border-t border-terminal-border mb-6">
                  <div className="text-terminal-text-muted text-xs font-semibold uppercase mb-3 font-mono">
                    Features:
                  </div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-2.5 gap-x-3 text-xs text-terminal-text">
                    {project.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 truncate">
                        <Check size={13} className="text-terminal-green shrink-0" />
                        <span className="truncate">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Actions: GitHub & Live Demo with generous top spacing */}
            <div className="flex items-center gap-3.5 pt-5 mt-6 border-t border-terminal-border">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="term-btn term-btn--sm flex-1"
                  style={{ padding: '11px 20px' }}
                >
                  <GithubIcon size={14} />
                  <span>GitHub</span>
                </a>
              )}
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="term-btn term-btn--sm term-btn--primary flex-1"
                  style={{ padding: '11px 20px' }}
                >
                  <ExternalLink size={14} />
                  <span>Live Demo</span>
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProjectsSection;
