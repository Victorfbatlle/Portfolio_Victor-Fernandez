import React from 'react';
import { CheckCircle2, FileKey2, KeyRound, Lock, ShieldCheck } from 'lucide-react';

export const CryptographyPipelineVisual: React.FC<{ compact?: boolean }> = ({
  compact = false,
}) => {
  return (
    <div
      className={`w-full h-full flex flex-col justify-between bg-[#F4F6FA] dark:bg-[#080B10] text-zinc-900 dark:text-zinc-100 ${
        compact ? 'p-4 sm:p-5' : 'p-6 sm:p-8'
      }`}
    >
      {/* Top pipeline header */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-zinc-200 dark:border-zinc-800">
        <div className="flex items-center gap-2">
          <Lock className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
          <span className="font-mono text-xs font-medium tracking-tight text-zinc-950 dark:text-zinc-50">
            Pipeline Híbrido OpenSSL (Linux)
          </span>
        </div>
        <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
          AES-256-CBC · RSA-2048 OAEP · RSA-PSS
        </span>
      </div>

      {/* 3-stage cryptographic workflow */}
      <div className="my-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
        {/* Stage 1: Symmetric + Asymmetric key wrapping */}
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0E131B] p-3.5 space-y-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-zinc-950 dark:text-zinc-100">
            <KeyRound className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" />
            <span>1. Confidencialidad</span>
          </div>
          <p className="font-mono text-[11px] text-zinc-700 dark:text-zinc-300">
            AES-256-CBC + PBKDF2
          </p>
          <p className="text-[11px] leading-snug text-zinc-500 dark:text-zinc-400">
            Clave aleatoria de 256 bits cifrada con RSA-2048 OAEP (SHA-256).
          </p>
        </div>

        {/* Stage 2: Integrity & Non-repudiation */}
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0E131B] p-3.5 space-y-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-zinc-950 dark:text-zinc-100">
            <FileKey2 className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" />
            <span>2. Firma Digital</span>
          </div>
          <p className="font-mono text-[11px] text-zinc-700 dark:text-zinc-300">
            SHA-256 + RSA-PSS
          </p>
          <p className="text-[11px] leading-snug text-zinc-500 dark:text-zinc-400">
            Hash binario firmado con clave privada y saltlen de 32 bytes.
          </p>
        </div>

        {/* Stage 3: Decryption & Verification */}
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0E131B] p-3.5 space-y-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-zinc-950 dark:text-zinc-100">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>3. Verificación</span>
          </div>
          <p className="font-mono text-[11px] text-emerald-700 dark:text-emerald-400">
            Signature Verified OK
          </p>
          <p className="text-[11px] leading-snug text-zinc-500 dark:text-zinc-400">
            Descifrado completo del mensaje y validación positiva de firma.
          </p>
        </div>
      </div>

      {/* Bottom verification summary */}
      <div className="pt-3 border-t border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-2 text-[11px] text-zinc-600 dark:text-zinc-400">
        <span className="inline-flex items-center gap-1.5 text-zinc-800 dark:text-zinc-200">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <span>Confidencialidad, integridad y no repudio validados</span>
        </span>
        <span className="font-mono text-zinc-900 dark:text-zinc-200">~/practica_openssl</span>
      </div>
    </div>
  );
};
