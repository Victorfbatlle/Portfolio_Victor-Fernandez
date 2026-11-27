import React, { useState } from 'react';
import { CREDENTIALS, EDUCATION, LANGUAGES, PROFILE, SKILL_GROUPS } from '../data/portfolioData';
import { RevealSection } from './RevealSection';

export const AboutAndJourneySection: React.FC = () => {
  const [activeSkillTab, setActiveSkillTab] = useState<'all' | 'tecnicas' | 'enfoque'>('all');

  const visibleSkillGroups =
    activeSkillTab === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group.id === activeSkillTab);

  return (
    <>
      {/* 02. Sobre mí */}
      <RevealSection
        id="sobre-mi"
        className="py-16 sm:py-24 border-t border-zinc-200 dark:border-zinc-800"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-medium text-blue-600 dark:text-blue-400 mb-2">
                02. Perfil Profesional
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 text-balance">
                Sobre Mí
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-5">
              {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-base sm:text-lg leading-relaxed text-zinc-700 dark:text-zinc-300 max-w-3xl"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </RevealSection>

      {/* 03. Formación, Idiomas y Datos de Interés */}
      <RevealSection
        id="formacion"
        className="py-16 sm:py-24 border-t border-zinc-200 dark:border-zinc-800"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Formación académica */}
            <div>
              <p className="text-xs font-medium text-blue-600 dark:text-blue-400 mb-2">
                03. Trayectoria Académica
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 mb-8">
                Formación
              </h2>

              <div className="divide-y divide-zinc-200 dark:divide-zinc-800 border-y border-zinc-200 dark:border-zinc-800">
                {EDUCATION.map((item) => (
                  <div key={item.id} className="py-6 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                      <span className="font-medium text-zinc-900 dark:text-zinc-100">
                        {item.institution}
                      </span>
                      <span className="font-mono tabular-nums">{item.period}</span>
                    </div>
                    <h3 className="font-display text-lg font-semibold text-zinc-950 dark:text-zinc-50">
                      {item.degree}
                    </h3>
                    <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                      {item.focus}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Idiomas */}
            <div>
              <p className="text-xs font-medium text-blue-600 dark:text-blue-400 mb-2">
                04. Comunicación
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 mb-8">
                Idiomas
              </h2>

              <div className="divide-y divide-zinc-200 dark:divide-zinc-800 border-y border-zinc-200 dark:border-zinc-800">
                {LANGUAGES.map((lang) => (
                  <div key={lang.id} className="py-6 space-y-1.5">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-display text-lg font-semibold text-zinc-950 dark:text-zinc-50">
                        {lang.name}
                      </h3>
                      <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                        {lang.level}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                      {lang.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Datos de Interés / Certificaciones */}
          <div className="pt-8 border-t border-zinc-200 dark:border-zinc-800">
            <h3 className="font-display text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 mb-6">
              Datos de Interés y Certificaciones
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {CREDENTIALS.map((cred) => (
                <div
                  key={cred.id}
                  className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0E1116] flex flex-col justify-between gap-2"
                >
                  <div className="flex items-center justify-between gap-3 text-xs text-zinc-500 dark:text-zinc-400">
                    <span>{cred.issuer}</span>
                    <span className="font-medium text-blue-600 dark:text-blue-400">
                      {cred.status}
                    </span>
                  </div>
                  <h4 className="font-display text-lg font-semibold text-zinc-950 dark:text-zinc-50">
                    {cred.title}
                  </h4>
                </div>
              ))}
            </div>
          </div>
        </div>
      </RevealSection>

      {/* 05. Habilidades Técnicas y Competencias */}
      <RevealSection
        id="habilidades"
        className="py-16 sm:py-24 border-t border-zinc-200 dark:border-zinc-800"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-medium text-blue-600 dark:text-blue-400 mb-2">
                05. Capacidades
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
                Habilidades Técnicas y Competencias
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filtrar habilidades"
              className="no-print inline-flex items-center gap-1 p-1 rounded-xl bg-zinc-100 dark:bg-[#0E1116] border border-zinc-200 dark:border-zinc-800 self-start sm:self-auto"
            >
              {[
                { id: 'all' as const, label: 'Todas' },
                { id: 'tecnicas' as const, label: 'Técnicas' },
                { id: 'enfoque' as const, label: 'Enfoque' },
              ].map((tab) => {
                const active = activeSkillTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveSkillTab(tab.id)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      active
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

          <div
            className={`grid grid-cols-1 gap-8 ${
              visibleSkillGroups.length > 1 ? 'lg:grid-cols-2' : ''
            }`}
          >
            {visibleSkillGroups.map((group) => (
              <div
                key={group.id}
                className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0E1116] p-6 sm:p-8"
              >
                <h3 className="font-display text-xl font-bold text-zinc-950 dark:text-zinc-50 pb-4 border-b border-zinc-200 dark:border-zinc-800">
                  {group.title}
                </h3>
                <dl className="divide-y divide-zinc-200 dark:divide-zinc-800">
                  {group.items.map((skill) => (
                    <div key={skill.name} className="py-4 space-y-1">
                      <dt className="text-sm font-semibold text-zinc-950 dark:text-zinc-100">
                        {skill.name}
                      </dt>
                      <dd className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {skill.detail}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </div>
      </RevealSection>
    </>
  );
};
