import React from 'react';
import { Monitor, Server, ShieldCheck, Users } from 'lucide-react';

export const ActiveDirectoryBlueprint: React.FC<{ compact?: boolean }> = ({
  compact = false,
}) => {
  return (
    <div
      className={`w-full h-full flex flex-col justify-between bg-[#F4F6FA] dark:bg-[#080B10] text-zinc-900 dark:text-zinc-100 ${
        compact ? 'p-4 sm:p-5' : 'p-6 sm:p-8'
      }`}
    >
      {/* Top domain header */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-zinc-200 dark:border-zinc-800">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
          <span className="font-mono text-xs font-medium tracking-tight text-zinc-950 dark:text-zinc-50">
            Dominio: aureo.local
          </span>
        </div>
        <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
          200 trabajadores · 2 sedes · Red 172.20.10.4/28
        </span>
      </div>

      {/* Two sites + VPN replication schematic */}
      <div className="my-4 grid grid-cols-1 sm:grid-cols-2 gap-3 relative">
        {/* Sede 1 */}
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0E131B] p-3.5 space-y-2.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-zinc-950 dark:text-zinc-100">Sede 1</span>
            <span className="font-mono text-[11px] text-blue-600 dark:text-blue-400">
              CA-DC01 (AD DS · DNS)
            </span>
          </div>

          <div className="space-y-1.5 text-[11px] text-zinc-600 dark:text-zinc-400">
            <div className="flex items-center gap-1.5">
              <Server className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
              <span className="truncate">CasinoAureo · Win Server 2022</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Monitor className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
              <span className="truncate">CA-PC01 · Win 10 Pro (Oficina)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
              <span className="truncate">UOs: Dirección, RRHH, TI, Sala</span>
            </div>
          </div>
        </div>

        {/* Sede 2 */}
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0E131B] p-3.5 space-y-2.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-zinc-950 dark:text-zinc-100">Sede 2</span>
            <span className="font-mono text-[11px] text-blue-600 dark:text-blue-400">
              CA-DC02 (Replicación VPN)
            </span>
          </div>

          <div className="space-y-1.5 text-[11px] text-zinc-600 dark:text-zinc-400">
            <div className="flex items-center gap-1.5">
              <Server className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
              <span className="truncate">CA-FS01 · Archivos Compartidos</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Monitor className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
              <span className="truncate">CA-PC02 · Win 10 Pro (Planta)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
              <span className="truncate">UOs: Producción, Logística, Cajas</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom shared governance bar */}
      <div className="pt-3 border-t border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-2 text-[11px] text-zinc-600 dark:text-zinc-400">
        <span>AGDLP · GPOs (14+ chars, bloqueo USB, auditoría)</span>
        <span className="font-mono text-zinc-900 dark:text-zinc-200">Oracle VirtualBox Lab</span>
      </div>
    </div>
  );
};
