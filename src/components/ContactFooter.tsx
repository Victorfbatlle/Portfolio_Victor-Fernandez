import React, { useState } from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy, Mail, MapPin, Phone } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { RevealSection } from './RevealSection';

interface ContactFooterProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export const ContactFooter: React.FC<ContactFooterProps> = ({ theme, onToggleTheme }) => {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
    }
  };

  return (
    <>
      <RevealSection
        id="contacto"
        className="py-16 sm:py-24 border-t border-zinc-200 dark:border-zinc-800"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
                06. Contacto y Perfiles
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 text-balance">
                Canales directos y enlaces profesionales
              </h2>
              <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
                Disponible en Barcelona para prácticas en empresa y proyectos en administración de sistemas, redes y ciberseguridad.
              </p>
            </div>

            <div className="lg:col-span-7 divide-y divide-zinc-200 dark:divide-zinc-800 border-y border-zinc-200 dark:border-zinc-800">
              {/* Email */}
              <div className="py-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">Correo electrónico</p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-sm sm:text-base font-medium text-zinc-950 dark:text-zinc-100 hover:underline truncate block"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.email, 'email')}
                  aria-label="Copiar correo electrónico"
                  className="no-print inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors cursor-pointer shrink-0"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                      <span>Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copiar</span>
                    </>
                  )}
                </button>
              </div>

              {/* Teléfono */}
              <div className="py-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <Phone className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                  <div>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">Teléfono</p>
                    <a
                      href={`tel:${PROFILE.phoneHref}`}
                      className="font-mono tabular-nums text-sm sm:text-base font-medium text-zinc-950 dark:text-zinc-100 hover:underline block"
                    >
                      {PROFILE.phone}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.phone, 'phone')}
                  aria-label="Copiar número de teléfono"
                  className="no-print inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors cursor-pointer shrink-0"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                      <span>Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copiar</span>
                    </>
                  )}
                </button>
              </div>

              {/* GitHub */}
              <div className="py-4 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">GitHub</p>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm sm:text-base font-medium text-zinc-950 dark:text-zinc-100 hover:text-blue-600 dark:hover:text-blue-400 transition-colors truncate block"
                  >
                    {PROFILE.githubHandle}
                  </a>
                </div>

                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Abrir perfil de GitHub"
                  className="no-print inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors shrink-0"
                >
                  <span>Abrir</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* LinkedIn */}
              <div className="py-4 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">LinkedIn</p>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm sm:text-base font-medium text-zinc-950 dark:text-zinc-100 hover:text-blue-600 dark:hover:text-blue-400 transition-colors truncate block"
                  >
                    {PROFILE.linkedinHandle}
                  </a>
                </div>

                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Abrir perfil de LinkedIn"
                  className="no-print inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors shrink-0"
                >
                  <span>Abrir</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Ubicación */}
              <div className="py-4 flex items-center gap-3">
                <MapPin className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                <div>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">Ubicación</p>
                  <p className="text-sm sm:text-base font-medium text-zinc-950 dark:text-zinc-100">
                    {PROFILE.city}, España
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </RevealSection>

      {/* Clean editorial footer */}
      <footer className="no-print border-t border-zinc-200 dark:border-zinc-800 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500 dark:text-zinc-400">
          <p>
            © 2026 {PROFILE.name} · {PROFILE.city} · Portfolio Profesional ASIX
          </p>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onToggleTheme}
              className="hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors cursor-pointer"
            >
              {theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1 hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors cursor-pointer"
            >
              <span>Volver arriba</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </footer>
    </>
  );
};
