'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useApp } from '../context/AppContext';
import { ShieldCheck, MessageSquare, LayoutGrid, Award, Lock } from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();
  const { discordHandle, setShowOwnerPortal } = useApp();

  const isActive = (path: string) => pathname === path;

  return (
    <nav className="sticky top-0 z-40 bg-slate-950/75 backdrop-blur-xl border-b border-white/5 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20 gap-2">
          
          {/* Logo element with Strategy Theme */}
          <Link href="/" className="flex items-center space-x-3 cursor-pointer">
            <div className="relative p-2.5 bg-gradient-to-br from-indigo-600 to-cyan-500 rounded-lg shadow-inner">
              <Award className="w-6 h-6 text-white" id="nav-logo-icon" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full border-2 border-slate-950" title="Trading Engine Online" />
            </div>
            <div>
              <h1 className="font-display text-base sm:text-xl font-bold tracking-tight text-white flex items-center gap-1.5 truncate" id="nav-brand-name">
                DOMINATIONS <span className="text-indigo-400">SECURE</span>
              </h1>
              <p className="font-mono text-[9px] tracking-widest text-indigo-305 uppercase hidden sm:block">Account safe-trade harbor</p>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              id="nav-link-listings"
              href="/"
              className={`font-display text-sm font-semibold tracking-wider transition-colors duration-200 cursor-pointer ${
                isActive('/')
                  ? 'text-cyan-400 border-b-2 border-cyan-400 pb-1'
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              SHOWCASE
            </Link>
            <Link
              id="nav-link-safety"
              href="/safety"
              className={`font-display text-sm font-semibold tracking-wider transition-colors duration-200 cursor-pointer ${
                isActive('/safety')
                  ? 'text-cyan-400 border-b-2 border-cyan-400 pb-1'
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              TRANSFER PROTOCOL
            </Link>
            <Link
              id="nav-link-calculator"
              href="/calculator"
              className={`font-display text-sm font-semibold tracking-wider transition-colors duration-200 cursor-pointer ${
                isActive('/calculator')
                  ? 'text-cyan-400 border-b-2 border-cyan-400 pb-1'
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              PRICE APPRAISER
            </Link>
          </div>

          {/* Right Action Widgets */}
          <div className="flex items-center space-x-2 sm:space-x-3 shrink-0">
            {/* Discord Badge Quick-Link */}
            <a
              id="discord-nav-badge"
              href={`https://discord.com/users/${discordHandle}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-1.5 bg-indigo-950/60 border border-indigo-500/35 hover:bg-indigo-900/80 px-2.5 sm:px-3.5 py-1.5 rounded-full text-xs font-mono text-indigo-200 transition-all shadow-md group max-w-[140px] sm:max-w-none"
            >
              <MessageSquare className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform shrink-0" />
              <span className="hidden md:inline text-indigo-300/80">Discord:</span>
              <span className="font-bold truncate">{discordHandle}</span>
            </a>

            {/* Dashboard Owner Key Access Toggle */}
            <button
              id="owner-portal-trigger"
              onClick={() => setShowOwnerPortal(true)}
              title="Seller Dashboard Portal"
              className="p-2 bg-white/5 border border-white/10 hover:border-indigo-400 rounded-lg text-indigo-300 hover:bg-white/10 transition-all flex items-center justify-center cursor-pointer"
            >
              <Lock className="w-4 h-4 text-indigo-400" />
              <span className="sr-only">Owner Portal</span>
            </button>
          </div>

        </div>
      </div>
      
      {/* Mobile Bar details */}
      <div className="md:hidden flex justify-around py-2 bg-slate-950/90 border-t border-white/5 text-[11px]">
        <Link
          href="/"
          className={`flex items-center space-x-1.5 px-3 py-1 rounded transition-colors ${
            isActive('/') ? 'text-cyan-400 bg-white/5' : 'text-gray-300'
          }`}
        >
          <LayoutGrid className="w-3.5 h-3.5 text-cyan-400" />
          <span className="font-display">Showcase</span>
        </Link>
        <Link
          href="/safety"
          className={`flex items-center space-x-1.5 px-3 py-1 rounded transition-colors ${
            isActive('/safety') ? 'text-cyan-400 bg-white/5' : 'text-gray-300'
          }`}
        >
          <ShieldCheck className="w-3.5 h-3.5 text-indigo-400" />
          <span className="font-display">Safety Guide</span>
        </Link>
        <Link
          href="/calculator"
          className={`flex items-center space-x-1.5 px-3 py-1 rounded transition-colors ${
            isActive('/calculator') ? 'text-cyan-400 bg-white/5' : 'text-gray-300'
          }`}
        >
          <Award className="w-3.5 h-3.5 text-cyan-400" />
          <span className="font-display">Valuator</span>
        </Link>
      </div>
    </nav>
  );
}

