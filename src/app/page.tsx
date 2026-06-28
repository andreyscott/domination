'use client';

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import ListingCard from '../components/ListingCard';
import { DomiNationsAccount } from '../types';
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  SlidersHorizontal,
  RefreshCw,
  ShieldAlert,
  Copy,
  ExternalLink,
  CheckCircle2
} from 'lucide-react';

export default function ShowcasePage() {
  const { accounts, discordHandle } = useApp();

  // Custom Filters States
  const [selectedAgeFilter, setSelectedAgeFilter] = useState<string>('ALL');
  const [selectedNationFilter, setSelectedNationFilter] = useState<string>('ALL');
  const [maxPriceFilter, setMaxPriceFilter] = useState<number>(600);

  // Active Contact Popup Modal State
  const [selectedContactAccount, setSelectedContactAccount] = useState<DomiNationsAccount | null>(null);
  const [copiedModalContactMsg, setCopiedModalContactMsg] = useState<boolean>(false);

  // Handle direct contact action click
  const handleInitiateContact = (acc: DomiNationsAccount) => {
    setSelectedContactAccount(acc);
  };

  const copyContactModalText = () => {
    if (!selectedContactAccount) return;
    const directMsg = `Hey Audrey! I'm interested in buying your DomiNations Account: "${selectedContactAccount.title}" (ID: ${selectedContactAccount.id}, Age: ${selectedContactAccount.age}, Price: $${selectedContactAccount.price}). Let's talk safe transaction settings!`;
    navigator.clipboard.writeText(directMsg);
    setCopiedModalContactMsg(true);
    setTimeout(() => setCopiedModalContactMsg(false), 2000);
  };

  // Filter accounts list based on UI controls
  const filteredAccounts = accounts.filter(acc => {
    const ageMatch = selectedAgeFilter === 'ALL' || acc.age === selectedAgeFilter;
    const nationMatch = selectedNationFilter === 'ALL' || acc.nation === selectedNationFilter;
    const priceMatch = acc.price <= maxPriceFilter;
    return ageMatch && nationMatch && priceMatch;
  });

  return (
    <div className="space-y-10">
      {/* ATMOSPHERIC HERO SECTION */}
      <div className="relative rounded-2xl overflow-hidden frosted-panel p-5 sm:p-8 lg:p-12 mb-10 shadow-2xl text-left">
        {/* Ambient gold glow particle bubbles */}
        <div className="absolute top-1/4 right-[10%] w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none glow-pulsing" />

        <div className="relative z-10 max-w-2xl space-y-5">
          <div className="inline-flex items-center space-x-2 bg-[#1e1b4b]/60 border border-indigo-500/30 px-3.5 py-1.5 rounded-full text-[10.5px] font-mono text-indigo-300 font-bold tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>100% Secure Strategy Account Depot</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-none tracking-tight uppercase">
            Premium <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-400 to-indigo-600">DomiNations</span> Accounts Shop
          </h2>

          <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
            Skip years of upgrade timers, library research, and university leaders. Buy and sell elite accounts directly with the owner over Discord. Safe, fast, and completely free of broker commission marks.
          </p>

          <div className="pt-2 flex flex-wrap gap-4 text-xs font-mono">
            <div className="flex items-center gap-1.5 text-emerald-400 font-bold">
              <ShieldCheck className="w-4 h-4" /> Zero-Scam Handover Guide
            </div>
            <div className="text-gray-500">•</div>
            <div className="flex items-center gap-1.5 text-indigo-300 font-bold">
              🍔 Discord Screenshare Verification
            </div>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => {
                const el = document.getElementById('listings-display-grid');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white font-bold rounded-lg text-xs tracking-wider uppercase transition-all shadow-lg flex items-center justify-center gap-1 cursor-pointer"
            >
              <span>Browse Showcase</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <a
              href="/safety"
              className="px-5 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 hover:text-white rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer text-center inline-block"
            >
              Our Safety Mandate
            </a>
          </div>
        </div>

        {/* Dynamic live statistics counters */}
        <div className="mt-8 pt-6 border-t border-white/5 grid grid-cols-2 sm:grid-cols-4 gap-4 text-left shrink-0">
          <div>
            <p className="text-2xl font-bold font-mono text-cyan-400">4+</p>
            <p className="text-[10px] text-gray-400 uppercase tracking-wider font-mono">Verified Ages Available</p>
          </div>
          <div>
            <p className="text-2xl font-bold font-mono text-indigo-400 flex items-center gap-1">
              100%
            </p>
            <p className="text-[10px] text-gray-400 uppercase tracking-wider font-mono">Discord Secure Record</p>
          </div>
          <div>
            <p className="text-2xl font-bold font-mono text-cyan-400">$0</p>
            <p className="text-[10px] text-gray-400 uppercase tracking-wider font-mono">Middleman Profit Fees</p>
          </div>
          <div>
            <p className="text-2xl font-bold font-mono text-indigo-400">Active</p>
            <p className="text-[10px] text-gray-400 uppercase tracking-wider font-mono">Escrow Link Isolation</p>
          </div>
        </div>
      </div>

      <div className="space-y-8 text-left">
        {/* Interactive Filters Rail */}
        <div className="frosted-panel rounded-xl p-5 space-y-4">
          <div className="flex items-center space-x-2 text-indigo-300 font-display font-bold text-xs uppercase tracking-wider border-b border-white/5 pb-2.5">
            <SlidersHorizontal className="w-4 h-4 text-cyan-400" />
            <span>Refine Showcase Catalog</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 text-xs">
            {/* Age Filter */}
            <div className="space-y-1">
              <label className="block text-[10px] uppercase font-mono tracking-wider text-gray-400">Filter by Civilization Age</label>
              <select
                value={selectedAgeFilter}
                onChange={(e) => setSelectedAgeFilter(e.target.value)}
                className="w-full bg-slate-950/60 border border-white/10 rounded p-2 text-white text-xs font-sans focus:outline-none focus:border-indigo-500"
              >
                <option value="ALL">All Ages Combined</option>
                <option value="Automation Age">Automation Age (Lvl 330+)</option>
                <option value="Drone Age">Drone Age (Lvl 310+)</option>
                <option value="Information Age">Information Age (Lvl 280+)</option>
                <option value="Digital Age">Digital Age (Lvl 250+)</option>
                <option value="Space Age">Space Age (Lvl 210+)</option>
                <option value="Cold War Age">Cold War Age</option>
              </select>
            </div>

            {/* Nation Filter */}
            <div className="space-y-1">
              <label className="block text-[10px] uppercase font-mono tracking-wider text-gray-400">Civilization Nation Buff</label>
              <select
                value={selectedNationFilter}
                onChange={(e) => setSelectedNationFilter(e.target.value)}
                className="w-full bg-slate-950/60 border border-white/10 rounded p-2 text-white text-xs font-sans focus:outline-none focus:border-indigo-500"
              >
                <option value="ALL">All Nations combined</option>
                <option value="Germans">Germans (Offense Meta)</option>
                <option value="French">French (Fast Recruitment)</option>
                <option value="British">British (High Loot %)</option>
              </select>
            </div>

            {/* Price Slider filter */}
            <div className="space-y-1">
              <div className="flex justify-between items-center text-xs font-mono text-gray-400 uppercase">
                <span>Max Investment Budget</span>
                <span className="font-bold text-cyan-400">${maxPriceFilter} USD</span>
              </div>
              <input
                type="range"
                min="50"
                max="600"
                step="10"
                value={maxPriceFilter}
                onChange={(e) => setMaxPriceFilter(Number(e.target.value))}
                className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500 mt-3"
              />
            </div>
          </div>

          {/* Active items / matching notice overlay */}
          <div className="flex justify-between items-center text-[11px] text-gray-400 pt-1.5 font-mono">
            <span>Matching count: <strong className="text-cyan-400">{filteredAccounts.length}</strong> items found</span>
            {(selectedAgeFilter !== 'ALL' || selectedNationFilter !== 'ALL' || maxPriceFilter < 600) && (
              <button
                onClick={() => {
                  setSelectedAgeFilter('ALL');
                  setSelectedNationFilter('ALL');
                  setMaxPriceFilter(600);
                }}
                className="text-xs text-cyan-400 hover:underline flex items-center gap-1 font-sans font-semibold cursor-pointer"
              >
                <RefreshCw className="w-3 h-3" /> Clear Filters
              </button>
            )}
          </div>
        </div>

        {/* Showcase grid of accounts */}
        <div id="listings-display-grid" className="scroll-mt-24">
          <h3 className="font-display font-medium text-lg text-white uppercase tracking-wider mb-5 flex items-center gap-2">
            <span className="w-2.5 h-1 bg-indigo-500 rounded-full" />
            Available Premium Showcase
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredAccounts.map((account) => (
              <ListingCard
                key={account.id}
                account={account}
                onContact={handleInitiateContact}
              />
            ))}

            {filteredAccounts.length === 0 && (
              <div className="col-span-full py-16 text-center border-2 border-dashed border-white/10 rounded-xl bg-white/3 max-w-lg mx-auto w-full space-y-4">
                <ShieldAlert className="w-8 h-8 text-cyan-400 mx-auto opacity-70" />
                <div>
                  <p className="font-bold text-slate-100">No strategy accounts match current filters</p>
                  <p className="text-xs text-gray-400 mt-1">Try resetting the age civilization filters or sliding budget constraint higher.</p>
                </div>
                <button
                  onClick={() => {
                    setSelectedAgeFilter('ALL');
                    setSelectedNationFilter('ALL');
                    setMaxPriceFilter(600);
                  }}
                  className="px-4 py-2 bg-indigo-950/40 border border-indigo-500/30 rounded text-xs text-indigo-300 hover:bg-indigo-500/10 font-bold cursor-pointer"
                >
                  Reset Filter Criteria
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* DISCORD TRANSACTION MODAL popup */}
      {selectedContactAccount && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-black/85 backdrop-blur-md animate-fade-in" id="contact-safe-backdrop">
          <div className="relative w-full max-w-md frosted-panel-strong rounded-t-2xl sm:rounded-xl overflow-hidden shadow-2xl p-5 sm:p-6 text-left space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-start">
              <div className="flex items-center space-x-2.5">
                <div className="w-8 h-8 rounded-full bg-indigo-950 border border-indigo-500 flex items-center justify-center text-indigo-300 font-mono text-xs font-black shrink-0">
                  D
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider">Secure Discord Handshake</h4>
                  <p className="font-mono text-[9px] uppercase tracking-widest text-indigo-400">Guaranteed 1-to-1 unlinked handover</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedContactAccount(null)}
                className="text-gray-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="p-4 bg-slate-950/50 border border-white/10 rounded-lg space-y-3">
              <div>
                <span className="text-[10px] text-gray-400 uppercase tracking-wider font-mono">1. Copy Pre-made Inquiry Message</span>
                <div className="mt-1 flex gap-2">
                  <div className="flex-1 bg-slate-900/50 border border-white/5 p-2.5 rounded text-[11px] font-sans font-medium text-gray-300 italic max-h-20 overflow-y-auto leading-relaxed select-all">
                    Hey Audrey! I&apos;m interested in buying your DomiNations Account: &quot;{selectedContactAccount.title}&quot; (ID: {selectedContactAccount.id}, Level {selectedContactAccount.level}, priced at ${selectedContactAccount.price}). Let&apos;s coordinate safe payment!
                  </div>
                  <button
                    onClick={copyContactModalText}
                    className="p-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded transition-colors flex items-center justify-center self-start cursor-pointer"
                    title="Copy to clipboard"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
                {copiedModalContactMsg && (
                  <p className="text-[10px] text-green-400 font-mono mt-1 text-right">✓ Template message copied to clipboard!</p>
                )}
              </div>

              <div>
                <span className="text-[10px] text-gray-400 uppercase tracking-widest font-mono">2. Send Direct DM to owner</span>
                <div className="mt-1.5 flex justify-between items-center bg-indigo-950/40 border border-indigo-500/20 p-2.5 rounded">
                  <div>
                    <p className="text-[10px] text-indigo-300/80 font-mono">Owner Tag:</p>
                    <p className="text-sm font-bold font-mono text-indigo-100">{discordHandle}</p>
                  </div>

                  <a
                    href={`https://discord.com/users/${discordHandle}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded text-xs font-mono font-bold flex items-center gap-1 transition-all"
                  >
                    <span>Open Discord</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>

            {/* Visual steps bullet info */}
            <div className="space-y-2 border-t border-white/10 pt-3">
              <h5 className="text-[10px] uppercase font-mono tracking-wider font-extrabold text-slate-200">Safe Decouple Sandbox Checklist:</h5>
              <ul className="text-[11px] text-gray-400 space-y-1">
                <li className="flex items-center gap-1.5 text-left">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" /> Live screenshare stream proves active crown reserve
                </li>
                <li className="flex items-center gap-1.5 text-left">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" /> Full primary Gmail decoupling removes recover keys
                </li>
                <li className="flex items-center gap-1.5 text-left">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" /> Transparent payment over safe escrow models
                </li>
              </ul>
            </div>

            <p className="text-[10.5px] text-gray-400 leading-relaxed text-center font-sans block">
              💡 By choosing direct Discord contact, we skip third party broker platform commissions, passing savings directly to you!
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
