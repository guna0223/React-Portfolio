import React, { useState } from 'react';
import { personalInfo, projects } from '../data/portfolio';

const FILTER_TAGS = [
  { id: 'all', label: 'all' },
  { id: 'MERN Stack', label: 'mern' },
  { id: 'Django / Python', label: 'django' },
  { id: 'React Application', label: 'react' },
  { id: 'Client Project', label: 'client' },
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
      <div className="term-prompt">
        <span className="term-prompt-user">{personalInfo.user}</span>
        <span className="term-prompt-at">@</span>
        <span className="term-prompt-host">{personalInfo.host}</span>
        <span className="term-prompt-symbol">:~$</span>
        <span className="term-prompt-cmd">ls -la projects/</span>
      </div>

      <div className="pl-0 sm:pl-2">
        {/* Filter tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6 text-xs sm:text-[13px]">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            {FILTER_TAGS.map((tag) => {
              const isActive = activeFilter === tag.id;
              return (
                <button
                  key={tag.id}
                  type="button"
                  onClick={() => setActiveFilter(tag.id)}
                  className={
                    isActive
                      ? 'text-terminal-green font-semibold'
                      : 'text-terminal-text-muted hover:text-terminal-text'
                  }
                >
                  {isActive ? `[${tag.label}]` : tag.label}
                </button>
              );
            })}
          </div>
          <span className="text-xs text-terminal-text-muted">
            total {filteredProjects.length}
          </span>
        </div>

        {/* Project list */}
        <div className="divide-y divide-terminal-border border-t border-terminal-border">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              id={`project-${project.slug}`}
              className="project-row py-7 grid grid-cols-1 md:grid-cols-12 gap-5 items-start"
            >
              {/* Text content */}
              <div className="md:col-span-8 space-y-3">
                <div>
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="text-terminal-green font-semibold text-xs">
                      {project.id}
                    </span>
                    <h3 className="text-base font-bold text-terminal-text">
                      {project.title}
                    </h3>
                    <span className="text-xs text-terminal-text-muted">
                      ({project.category})
                    </span>
                  </div>
                  <div className="text-xs text-terminal-text-muted mt-0.5">
                    ./projects/{project.name} — {project.subtitle}
                  </div>
                </div>

                <p className="text-xs sm:text-[13px] text-terminal-text-muted leading-relaxed">
                  {project.description}
                </p>

                <div className="text-xs">
                  <span className="text-terminal-text-muted">stack: </span>
                  <span className="text-terminal-text">{project.stack.join(', ')}</span>
                </div>

                {project.features && project.features.length > 0 && (
                  <ul className="space-y-1 text-xs text-terminal-text-muted">
                    {project.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-terminal-green shrink-0">-</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="term-link"
                    >
                      github
                    </a>
                  )}
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="term-link term-link--accent"
                    >
                      live demo
                    </a>
                  )}
                </div>
              </div>

              {/* Subtle thumbnail preview */}
              {project.image && (
                <div className="md:col-span-4">
                  <div className="project-thumb">
                    <img src={project.image} alt={project.title} loading="lazy" />
                  </div>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
