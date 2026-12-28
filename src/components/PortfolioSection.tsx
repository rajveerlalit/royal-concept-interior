import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_PROJECTS, SPACE_CATEGORIES } from '../data/content';
import { filterProjectsByCategory, type PortfolioProject, type SpaceCategory } from '../utils/contact';

interface PortfolioSectionProps {
  onSelectProject: (project: PortfolioProject) => void;
}

export function PortfolioSection({ onSelectProject }: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] = useState<SpaceCategory>('All');
  const filteredProjects = filterProjectsByCategory(PORTFOLIO_PROJECTS, activeCategory);

  return (
    <section id="work" className="border-b border-[var(--color-line)] py-20 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--color-line)] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-xl space-y-3">
            <p className="text-sm font-medium text-[var(--color-brass-dark)]">Selected Portfolio</p>
            <h2 className="font-display text-[clamp(2.1rem,3.4vw,3.1rem)] font-semibold leading-[1.08] tracking-[-0.01em] text-[var(--color-ink)]">
              Interior studies &amp; spatial finishes
            </h2>
          </div>

          <div className="flex flex-col items-start gap-3 lg:items-end">
            {/* Functional filter segmented control */}
            <div
              role="group"
              aria-label="Filter projects by space type"
              className="flex flex-wrap items-center gap-1 rounded-sm bg-[var(--color-surface)] p-1"
            >
              {SPACE_CATEGORIES.map((category) => {
                const isActive = category === activeCategory;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    aria-pressed={isActive}
                    className={`cursor-pointer whitespace-nowrap rounded-sm px-3.5 py-2 text-xs font-medium transition-colors ${
                      isActive
                        ? 'bg-[var(--color-surface-elevated)] text-[var(--color-ink)] shadow-xs'
                        : 'text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-[var(--color-ink-subtle)]" aria-live="polite">
              Showing <span className="font-mono-num font-medium text-[var(--color-ink)]">{filteredProjects.length}</span>{' '}
              {filteredProjects.length === 1 ? 'space' : 'spaces'}
            </p>
          </div>
        </div>

        {/* Asymmetric editorial grid */}
        <div
          className="mt-10 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3"
          data-testid="portfolio-grid"
        >
          {filteredProjects.map((project, index) => {
            const isTopRowAll = activeCategory === 'All' && index < 2;
            const isHeroSpan = activeCategory === 'All' && index === 0;
            return (
              <article
                key={project.id}
                className={`group flex flex-col ${isHeroSpan ? 'md:col-span-2 lg:col-span-2' : ''}`}
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  aria-label={`Inspect ${project.title}`}
                  className="flex h-full w-full cursor-pointer flex-col text-left focus-visible:outline-offset-4"
                >
                  <div
                    className={`relative w-full overflow-hidden rounded-sm bg-[var(--color-surface)] ${
                      isTopRowAll ? 'aspect-[4/3] lg:aspect-auto lg:h-[380px]' : 'aspect-[4/3]'
                    }`}
                  >
                    <img
                      src={project.imageUrl}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="mt-4 flex flex-col gap-2.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--color-ink-subtle)]">
                      <span>{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-num">{project.areaLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-num">{project.year}</span>
                    </div>

                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-display text-[1.55rem] font-semibold leading-tight text-[var(--color-ink)] transition-colors group-hover:text-[var(--color-brass-dark)]">
                        {project.title}
                      </h3>
                      <ArrowUpRight
                        className="mt-1 h-4 w-4 shrink-0 text-[var(--color-ink-subtle)] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--color-brass-dark)]"
                        aria-hidden="true"
                      />
                    </div>

                    <p className="max-w-[56ch] text-sm leading-relaxed text-[var(--color-ink-muted)]">
                      {project.summary}
                    </p>

                    <p className="pt-1 text-xs font-medium text-[var(--color-brass-dark)]">
                      View materials &amp; details
                    </p>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
