import React, { useState } from 'react';
import { projects } from '../data/portfolio';

const FILTER_TAGS = [
  { id: 'all', label: 'all' },
  { id: 'MERN Stack', label: 'mern' },
  { id: 'Django / Python', label: 'django' },
  { id: 'React Application', label: 'react' },
  { id: 'Client Project', label: 'client' },
];

export const ProjectsSection = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [currentIndex, setCurrentIndex] = useState(0);

  const filteredProjects = projects.filter((p) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'MERN Stack') return p.category.includes('MERN');
    if (activeFilter === 'Django / Python') return p.category.includes('Django');
    if (activeFilter === 'React Application') return p.category.includes('React');
    if (activeFilter === 'Client Project') return p.category.includes('Client');
    return true;
  });

  const total = filteredProjects.length;
  const safeIndex = Math.min(currentIndex, Math.max(0, total - 1));
  const project = filteredProjects[safeIndex];

  const handleFilterChange = (tagId) => {
    setActiveFilter(tagId);
    setCurrentIndex(0);
  };

  const goPrev = () => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  };

  const goNext = () => {
    setCurrentIndex((prev) => Math.min(total - 1, prev + 1));
  };

  return (
    <div className="space-y-4">
      {/* Filter tabs + counter */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs sm:text-[13px]">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          {FILTER_TAGS.map((tag) => {
            const isActive = activeFilter === tag.id;
            return (
              <button
                key={tag.id}
                type="button"
                onClick={() => handleFilterChange(tag.id)}
                className={
                  isActive
                    ? 'text-ink font-bold'
                    : 'text-ink-muted hover:text-ink'
                }
              >
                {isActive ? `[${tag.label}]` : tag.label}
              </button>
            );
          })}
        </div>
        <span className="text-xs text-ink-dim">
          {total > 0 ? `${safeIndex + 1} / ${total}` : '0 / 0'}
        </span>
      </div>

      {/* Single Active Project */}
      {project && (
        <div className="border-t border-ink-line">
          <article
            key={project.id}
            id={`project-${project.slug}`}
            className="project-row py-5 grid grid-cols-1 md:grid-cols-12 gap-5 items-start"
          >
            <div className="md:col-span-8 space-y-2.5">
              <div>
                <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                  <span className="text-ink font-bold text-xs">{project.id}</span>
                  <h3 className="text-sm sm:text-base font-bold text-ink">
                    {project.title}
                  </h3>
                  <span className="text-xs text-ink-dim">({project.category})</span>
                </div>
                <div className="text-xs text-ink-muted mt-0.5">
                  ./projects/{project.name} — {project.subtitle}
                </div>
              </div>

              <p className="text-xs sm:text-[13px] text-ink-muted leading-relaxed">
                {project.description}
              </p>

              <div className="text-xs">
                <span className="text-ink font-semibold">stack: </span>
                <span className="text-ink">{project.stack.join(', ')}</span>
              </div>

              {project.features && project.features.length > 0 && (
                <ul className="space-y-1 text-xs text-ink-muted">
                  {project.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-ink shrink-0">-</span>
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

            {project.image && (
              <div className="md:col-span-4">
                <div className="project-thumb">
                  <img src={project.image} alt={project.title} loading="lazy" />
                </div>
              </div>
            )}
          </article>
        </div>
      )}

      {/* Pagination Controls */}
      {total > 1 && (
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-ink-line text-xs">
          <button
            type="button"
            onClick={goPrev}
            disabled={safeIndex === 0}
            className="term-link disabled:opacity-35 disabled:cursor-not-allowed"
          >
            prev
          </button>

          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            {filteredProjects.map((p, idx) => {
              const isCurrent = idx === safeIndex;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  className={
                    isCurrent
                      ? 'text-ink font-bold'
                      : 'text-ink-dim hover:text-ink'
                  }
                  aria-label={`Show project ${idx + 1}: ${p.title}`}
                  aria-current={isCurrent ? 'page' : undefined}
                >
                  {isCurrent ? `[${idx + 1}]` : idx + 1}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={goNext}
            disabled={safeIndex === total - 1}
            className="term-link disabled:opacity-35 disabled:cursor-not-allowed"
          >
            next
          </button>
        </div>
      )}
    </div>
  );
};

export default ProjectsSection;
