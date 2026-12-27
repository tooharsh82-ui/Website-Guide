import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { SITE_CONFIG, type ProjectItem, type WorkCategory } from '../data/siteConfig';
import { ScrollReveal } from './ScrollReveal';

function ProjectCover({ project }: { project: ProjectItem }) {
  const [imageFailed, setImageFailed] = useState(false);

  if (project.image && !imageFailed) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-2xl bg-[#EFF5FF]">
        <img
          src={project.image}
          alt={project.name}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImageFailed(true)}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-t-2xl bg-gradient-to-br from-[#1D4ED8] via-[#1B46C2] to-[#0B1B3F] p-5 text-white sm:p-6">
      {/* Subtle geometric rings for clean visual polish */}
      <svg
        aria-hidden="true"
        viewBox="0 0 240 240"
        fill="none"
        className="pointer-events-none absolute -right-10 -bottom-10 h-44 w-44 text-white/12"
      >
        <circle cx="120" cy="120" r="56" stroke="currentColor" strokeWidth="1.5" />
        <circle
          cx="120"
          cy="120"
          r="92"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="6 6"
        />
      </svg>

      {/* Minimal browser frame header bar */}
      <div className="relative flex items-center gap-1.5" aria-hidden="true">
        <span className="h-2 w-2 rounded-full bg-white/35" />
        <span className="h-2 w-2 rounded-full bg-white/25" />
        <span className="h-2 w-2 rounded-full bg-white/20" />
      </div>

      {/* Centered business name cover */}
      <div className="relative my-auto py-2">
        <p className="font-display text-xl leading-snug font-bold tracking-tight text-balance text-white sm:text-2xl">
          {project.name}
        </p>
      </div>

      <div className="relative h-1 w-10 rounded-full bg-white/35" aria-hidden="true" />
    </div>
  );
}

export function OurWork() {
  const [activeFilter, setActiveFilter] = useState<WorkCategory>('All');

  const filteredProjects =
    activeFilter === 'All'
      ? SITE_CONFIG.projects
      : SITE_CONFIG.projects.filter((project) => project.category === activeFilter);

  return (
    <section id="work" className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <h2 className="font-display text-[1.75rem] leading-tight font-bold tracking-tight text-[#0B1B3F] sm:text-[2.25rem]">
                Our Work
              </h2>
              <p className="mt-2.5 text-base leading-relaxed text-[#475569]">
                Open any sample website to see how it looks on your phone.
              </p>
            </div>

            {/* Interactive category filter tabs */}
            <div
              role="tablist"
              aria-label="Filter sample websites by category"
              className="flex flex-wrap items-center gap-1.5 rounded-xl bg-[#EFF5FF] p-1.5"
            >
              {SITE_CONFIG.workFilters.map((filter) => {
                const isActive = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(filter)}
                    className={`min-h-[40px] rounded-lg px-3.5 py-2 text-sm font-semibold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#1D4ED8] text-white shadow-sm'
                        : 'text-[#0B1B3F] hover:bg-white/70'
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {filteredProjects.map((project, index) => (
            <ScrollReveal key={project.id} delayMs={index * 60}>
              <article className="group card-shadow flex h-full flex-col overflow-hidden rounded-2xl border border-[#DCE6F7] bg-white transition-transform duration-200 hover:-translate-y-0.5">
                <ProjectCover project={project} />

                <div className="flex flex-1 flex-col items-start gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#1D4ED8]">{project.category}</p>
                    <h3 className="mt-1 font-display text-lg font-bold tracking-tight text-[#0B1B3F] sm:text-xl">
                      {project.name}
                    </h3>
                  </div>

                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-[#EFF5FF] px-4 py-2.5 text-sm font-semibold text-[#1D4ED8] transition-colors duration-150 hover:bg-[#1D4ED8] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] whitespace-nowrap sm:w-auto"
                  >
                    <span>View Website</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
