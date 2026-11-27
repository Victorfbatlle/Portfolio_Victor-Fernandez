import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Clock, Layers } from 'lucide-react';
import { PROJECTS, ProjectCategory, ProjectItem } from '../data/portfolioData';
import { RevealSection } from './RevealSection';
import { ProjectModal } from './ProjectModal';
import { ActiveDirectoryBlueprint } from './ActiveDirectoryBlueprint';
import { CryptographyPipelineVisual } from './CryptographyPipelineVisual';

const FILTER_TABS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'Todos' },
  { id: 'networks', label: 'Redes' },
  { id: 'systems', label: 'Sistemas' },
  { id: 'security', label: 'Ciberseguridad' },
  { id: 'database', label: 'Bases de Datos' },
  { id: 'web', label: 'Desarrollo Web' },
];

export const ProjectsSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return PROJECTS;
    return PROJECTS.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  const selectedProject: ProjectItem | null = useMemo(
    () => PROJECTS.find((p) => p.id === selectedProjectId) ?? null,
    [selectedProjectId]
  );

  const handleCycleProject = (direction: 'prev' | 'next') => {
    if (!selectedProjectId) return;
    const currentIndex = filteredProjects.findIndex((p) => p.id === selectedProjectId);
    if (currentIndex === -1) return;
    const nextIndex =
      direction === 'next'
        ? (currentIndex + 1) % filteredProjects.length
        : (currentIndex - 1 + filteredProjects.length) % filteredProjects.length;
    setSelectedProjectId(filteredProjects[nextIndex].id);
  };

  return (
    <RevealSection id="proyectos" className="py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header + interactive filter tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-blue-600 dark:text-blue-400 mb-2">
              01. Casos Técnicos y Despliegues
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 text-balance">
              Proyectos Destacados
            </h2>
            <p className="mt-3 text-base text-zinc-600 dark:text-zinc-300">
              Redes IPv4/IPv6 Dual-Stack, Active Directory empresarial en proceso, criptografía híbrida con OpenSSL, bases de datos SQL y desarrollo web en PHP.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar proyectos por categoría"
            className="no-print inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-zinc-100 dark:bg-[#0E1116] border border-zinc-200 dark:border-zinc-800 self-start lg:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-sm'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Balanced Bento Grid: 2 featured horizontal showcases + 2 balanced cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredProjects.map((project) => {
            const isWideShowcase = activeFilter === 'all' && project.featured;
            const isBroken = brokenImages[project.id];

            return (
              <article
                key={project.id}
                className={`group rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0E1116] overflow-hidden transition-transform duration-200 ease-out hover:-translate-y-1 ${
                  isWideShowcase ? 'lg:col-span-2' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedProjectId(project.id)}
                  className={`w-full text-left h-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                    isWideShowcase
                      ? 'grid grid-cols-1 lg:grid-cols-12 items-stretch'
                      : 'flex flex-col'
                  }`}
                >
                  {/* Visual container */}
                  <div
                    className={`relative overflow-hidden bg-zinc-100 dark:bg-zinc-950 ${
                      isWideShowcase
                        ? 'lg:col-span-6 min-h-[260px] lg:min-h-[340px] border-b lg:border-b-0 lg:border-r border-zinc-200 dark:border-zinc-800'
                        : 'w-full aspect-[4/3] border-b border-zinc-200 dark:border-zinc-800'
                    }`}
                  >
                    {project.visualType === 'ad-blueprint' ? (
                      <ActiveDirectoryBlueprint compact />
                    ) : project.visualType === 'crypto-pipeline' ? (
                      <CryptographyPipelineVisual compact />
                    ) : project.visualType === 'topology-image' && project.image && !isBroken ? (
                      <div className="w-full h-full bg-white p-4 sm:p-6 flex items-center justify-center">
                        <img
                          src={project.image}
                          alt={project.imageAlt ?? project.title}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setBrokenImages((prev) => ({ ...prev, [project.id]: true }))
                          }
                          className="w-full h-full max-h-[320px] object-contain transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                        />
                      </div>
                    ) : project.image && !isBroken ? (
                      <img
                        src={project.image}
                        alt={project.imageAlt ?? project.title}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setBrokenImages((prev) => ({ ...prev, [project.id]: true }))
                        }
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-zinc-200 to-zinc-300 dark:from-zinc-900 dark:to-zinc-950">
                        <Layers className="w-10 h-10 text-zinc-500 mb-3" />
                        <p className="font-display text-lg font-semibold text-zinc-800 dark:text-zinc-200">
                          {project.title}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Content block */}
                  <div
                    className={`p-6 sm:p-8 flex flex-col justify-between gap-6 ${
                      isWideShowcase ? 'lg:col-span-6' : 'flex-1'
                    }`}
                  >
                    <div>
                      {/* Unboxed metadata line */}
                      <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400 mb-3">
                        <span className="font-medium text-blue-600 dark:text-blue-400">
                          {project.categoryLabel}
                        </span>
                        <span aria-hidden="true">·</span>
                        {project.status === 'En proceso' ? (
                          <span className="inline-flex items-center gap-1 font-medium text-amber-600 dark:text-amber-400">
                            <Clock className="w-3.5 h-3.5" />
                            <span>En proceso</span>
                          </span>
                        ) : (
                          <span>{project.status}</span>
                        )}
                        <span aria-hidden="true">·</span>
                        <span>{project.collaborators}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{project.year}</span>
                      </div>

                      <div className="flex items-start justify-between gap-4">
                        <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-150 text-balance">
                          {project.title}
                        </h3>
                        <span className="no-print inline-flex items-center justify-center w-9 h-9 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 group-hover:bg-blue-600 group-hover:border-blue-600 group-hover:text-white transition-colors duration-150 shrink-0">
                          <ArrowUpRight className="w-4 h-4" />
                        </span>
                      </div>

                      <p className="mt-3 text-sm sm:text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
                        {project.summary}
                      </p>

                      {isWideShowcase && (
                        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-zinc-200 dark:border-zinc-800">
                          {project.specs.slice(0, 2).map((spec) => (
                            <div key={spec.label}>
                              <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                                {spec.label}
                              </p>
                              <p className="font-mono text-xs font-medium text-zinc-900 dark:text-zinc-100 truncate">
                                {spec.value}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Clean unboxed stack text with dot separators */}
                    <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between gap-4 text-xs text-zinc-500 dark:text-zinc-400">
                      <span className="truncate">{project.stack.join(' · ')}</span>
                      <span className="no-print font-medium text-zinc-900 dark:text-zinc-100 whitespace-nowrap shrink-0">
                        {project.documents && project.documents.length > 0
                          ? `Ver caso y PDF (${project.documents.length})`
                          : 'Ver caso técnico'}
                      </span>
                    </div>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProjectId(null)}
        onSelectProject={handleCycleProject}
        hasMultiple={filteredProjects.length > 1}
      />
    </RevealSection>
  );
};
