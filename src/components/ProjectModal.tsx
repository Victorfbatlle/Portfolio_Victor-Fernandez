import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, FileText, Layers, X } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import { ActiveDirectoryBlueprint } from './ActiveDirectoryBlueprint';
import { CryptographyPipelineVisual } from './CryptographyPipelineVisual';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelectProject: (direction: 'prev' | 'next') => void;
  hasMultiple: boolean;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onSelectProject,
  hasMultiple,
}) => {
  const [imgError, setImgError] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setImgError(false);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && hasMultiple) onSelectProject('prev');
      if (e.key === 'ArrowRight' && hasMultiple) onSelectProject('next');
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, onSelectProject, hasMultiple]);

  if (!project || typeof document === 'undefined') return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div className="min-h-full flex items-center justify-center p-4 sm:p-6">
        <div
          className="animate-modal-enter relative w-full max-w-4xl max-h-[88vh] flex flex-col overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0E1116] text-zinc-900 dark:text-zinc-100 shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Top bar inside modal */}
          <div className="shrink-0 z-10 flex items-center justify-between gap-4 px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0E1116]">
            <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400 truncate">
              <span className="font-medium text-blue-600 dark:text-blue-400">
                {project.categoryLabel}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-medium text-zinc-900 dark:text-zinc-100">{project.status}</span>
              <span aria-hidden="true">·</span>
              <span className="truncate">{project.collaborators}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{project.year}</span>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar detalle del proyecto"
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors duration-150 shrink-0 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Scrollable modal body */}
          <div ref={scrollContainerRef} className="flex-1 overflow-y-auto overscroll-contain">
            {/* Visual showcase */}
            <div className="relative w-full bg-zinc-100 dark:bg-zinc-950 overflow-hidden border-b border-zinc-200 dark:border-zinc-800">
              {project.visualType === 'ad-blueprint' ? (
                <ActiveDirectoryBlueprint />
              ) : project.visualType === 'crypto-pipeline' ? (
                <CryptographyPipelineVisual />
              ) : project.visualType === 'topology-image' && project.image && !imgError ? (
                <div className="bg-white p-4 sm:p-6 flex items-center justify-center">
                  <img
                    src={project.image}
                    alt={project.imageAlt ?? project.title}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full max-h-[420px] object-contain"
                  />
                </div>
              ) : project.image && !imgError ? (
                <div className="aspect-[16/9] w-full">
                  <img
                    src={project.image}
                    alt={project.imageAlt ?? project.title}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="aspect-[16/9] w-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-zinc-200 to-zinc-300 dark:from-zinc-900 dark:to-zinc-950">
                  <Layers className="w-10 h-10 text-zinc-500 mb-3" />
                  <p className="font-display text-lg font-semibold">{project.title}</p>
                </div>
              )}
            </div>

            {/* Case study body */}
            <div className="p-6 sm:p-8 space-y-8">
              <div>
                <h2
                  id="project-modal-title"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 text-balance mb-3"
            >
              {project.title}
            </h2>
            <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
              {project.context}
            </p>
          </div>

          {/* Technical parameters strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 py-5 border-y border-zinc-200 dark:border-zinc-800">
            {project.specs.map((spec) => (
              <div key={spec.label} className="space-y-1">
                <p className="text-xs text-zinc-500 dark:text-zinc-400">{spec.label}</p>
                <p className="font-mono tabular-nums text-xs sm:text-sm font-medium text-zinc-950 dark:text-zinc-100">
                  {spec.value}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 space-y-3">
              <h3 className="text-sm font-semibold text-zinc-950 dark:text-zinc-100">
                Desarrollo Técnico Realizado
              </h3>
              <ul className="space-y-2.5">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300"
                  >
                    <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-5">
              <div>
                <h3 className="text-sm font-semibold text-zinc-950 dark:text-zinc-100 mb-2">
                  Tecnologías y Áreas
                </h3>
                <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                  {project.stack.join(' · ')}
                </p>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-zinc-950 dark:text-zinc-100 mb-2">
                  Resultado y Estado
                </h3>
                <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                  {project.outcome}
                </p>
              </div>
            </div>
          </div>

          {/* Real PDF documentation links */}
          {project.documents && project.documents.length > 0 && (
            <div className="pt-6 border-t border-zinc-200 dark:border-zinc-800 space-y-3">
              <h3 className="text-sm font-semibold text-zinc-950 dark:text-zinc-100">
                Documentación del Proyecto
              </h3>
              <div className="flex flex-wrap gap-3">
                {project.documents.map((doc) => (
                  <a
                    key={doc.url}
                    href={doc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#050505] text-zinc-900 dark:text-zinc-100 hover:border-blue-600 hover:text-blue-600 dark:hover:border-blue-500 dark:hover:text-blue-400 transition-colors duration-150"
                  >
                    <FileText className="w-4 h-4 shrink-0" />
                    <span>{doc.label}</span>
                  </a>
                ))}
              </div>
            </div>
          )}

          {hasMultiple && (
            <div className="flex items-center justify-between pt-6 border-t border-zinc-200 dark:border-zinc-800">
              <button
                type="button"
                onClick={() => onSelectProject('prev')}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors duration-150 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Anterior</span>
              </button>

              <button
                type="button"
                onClick={() => onSelectProject('next')}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors duration-150 cursor-pointer"
              >
                <span>Siguiente</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};
