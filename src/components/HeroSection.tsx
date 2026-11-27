import React from 'react';
import { ArrowDownRight, FileText, Moon, Printer, Sun } from 'lucide-react';
import { HERO_METRICS, PROFILE } from '../data/portfolioData';

interface HeroSectionProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ theme, onToggleTheme }) => {
  const scrollToProjects = () => {
    const el = document.getElementById('proyectos');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="inicio" className="pt-12 pb-12 sm:pt-16 sm:pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Typographic-first editorial hero without personal portrait */}
        <div className="max-w-4xl">
          <p className="text-sm font-medium text-blue-600 dark:text-blue-400 tracking-tight mb-4">
            {PROFILE.role} · {PROFILE.city}
          </p>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-bold tracking-tight leading-[1.05] text-zinc-950 dark:text-zinc-50 text-balance mb-6">
            {PROFILE.headline}
          </h1>

          <p className="text-base sm:text-lg leading-relaxed text-zinc-600 dark:text-zinc-300 max-w-3xl mb-8">
            {PROFILE.lead}
          </p>

          {/* Hero action & workspace controls */}
          <div className="no-print flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={scrollToProjects}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold rounded-lg bg-zinc-950 text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <span>Explorar proyectos</span>
              <ArrowDownRight className="w-4 h-4" />
            </button>

            <a
              href={PROFILE.cvPdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0E1116] text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <FileText className="w-4 h-4" />
              <span>Ver CV (PDF)</span>
            </a>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0E1116] text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <Printer className="w-4 h-4" />
              <span>Imprimir</span>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
              className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0E1116] text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-4 h-4 text-amber-400" />
                  <span>Modo claro</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-blue-600" />
                  <span>Modo oscuro</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Full-width 4-column key highlights strip */}
        <div className="mt-12 pt-8 border-t border-zinc-200 dark:border-zinc-800 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {HERO_METRICS.map((metric) => (
            <div key={metric.label} className="space-y-1">
              <p className="font-mono tabular-nums text-2xl sm:text-3xl font-medium tracking-tight text-zinc-950 dark:text-zinc-50">
                {metric.value}
              </p>
              <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                {metric.label}
              </p>
              <p className="text-xs text-zinc-600 dark:text-zinc-400">{metric.detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle editorial marquee ribbon divider */}
      <div
        aria-hidden="true"
        className="no-print marquee-wrapper mt-12 border-y border-zinc-200 dark:border-zinc-800 bg-zinc-100/70 dark:bg-[#0B0D11] py-3 overflow-hidden select-none"
      >
        <div className="marquee-track text-xs sm:text-sm font-medium text-zinc-500 dark:text-zinc-400 tracking-wide">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 pr-8 whitespace-nowrap">
              <span>Redes IPv4 & IPv6 Dual-Stack</span>
              <span>·</span>
              <span>Casino Áureo Active Directory</span>
              <span>·</span>
              <span>Criptografía Híbrida OpenSSL</span>
              <span>·</span>
              <span>CCNA 1 Cisco Networking</span>
              <span>·</span>
              <span>Bases de Datos SQL</span>
              <span>·</span>
              <span>Desarrollo Web PHP</span>
              <span>·</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
