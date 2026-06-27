'use client';

import React from 'react';
import { useApp } from '../context/AppContext';

export default function Footer() {
  const { discordHandle, setShowOwnerPortal } = useApp();

  return (
    <footer className="bg-slate-950/80 border-t border-white/10 py-8 text-center text-xs text-gray-400 mt-20 relative overflow-hidden shrink-0">
      <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-4 text-left">
        <div>
          <p className="font-display font-bold tracking-wide text-white uppercase text-sm">
            DOMINATIONS <span className="text-indigo-400">SECURE</span>
          </p>
          <p className="text-[10px] text-gray-400 mt-1">
            An independent safe-trade portal. Designed for dedicated civilization builders in 2026.
          </p>
        </div>

        <div className="flex flex-col sm:items-end gap-1">
          <p className="text-[10px] font-mono text-gray-400">
            Direct Sync Tag: <span className="text-cyan-400 underline font-semibold cursor-pointer" onClick={() => setShowOwnerPortal(true)}>{discordHandle}</span>
          </p>
          <p className="text-[9px] text-indigo-400/60 block">
            No association with Big Huge Games or Nexon Publishing Corp. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
