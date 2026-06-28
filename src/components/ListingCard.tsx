'use client';

import React, { useState } from 'react';
import { DomiNationsAccount } from '../types';
import { Award, ShieldAlert, Star, MessageSquare, Flame, Shield, Sparkles, CheckCircle2, Copy, ExternalLink, Calendar, HelpCircle, ChevronLeft, ChevronRight } from 'lucide-react';

interface ListingCardProps {
  key?: string;
  account: DomiNationsAccount;
  onContact: (account: DomiNationsAccount) => void;
}

export default function ListingCard({ account, onContact }: ListingCardProps) {
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [copiedTemplate, setCopiedTemplate] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState<number>(0);

  const imageList = account.imageUrls && account.imageUrls.length > 0
    ? account.imageUrls
    : account.imageUrl
      ? [account.imageUrl]
      : ['https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800'];

  const activeImage = imageList[currentImageIndex % imageList.length];

  const handlePrevImage = () => {
    setCurrentImageIndex((index) => (index - 1 + imageList.length) % imageList.length);
  };

  const handleNextImage = () => {
    setCurrentImageIndex((index) => (index + 1) % imageList.length);
  };

  // Helper to color code the Age tiers for premium RPG feel
  const getAgeColor = (age: string) => {
    switch (age) {
      case 'Automation Age':
        return 'from-violet-600 to-indigo-700 text-violet-100 border-violet-400';
      case 'Drone Age':
        return 'from-rose-600 to-amber-600 text-rose-100 border-rose-400';
      case 'Information Age':
        return 'from-cyan-600 to-blue-700 text-cyan-100 border-cyan-400';
      case 'Digital Age':
        return 'from-emerald-600 to-teal-700 text-emerald-100 border-emerald-400';
      case 'Space Age':
        return 'from-amber-600 to-yellow-700 text-amber-50 border-amber-300';
      case 'Cold War Age':
        return 'from-neutral-600 to-neutral-800 text-neutral-100 border-neutral-400';
      default:
        return 'from-amber-800 to-yellow-900 text-amber-100 border-amber-800';
    }
  };

  const discordMsgTemplate = `Hey Audrey! I'm interested in buying your DomiNations Account: "${account.title}" (ID: ${account.id}, Level ${account.level}, priced at $${account.price}). Let's coordinate safe payment!`;

  const handleCopyDiscordTemplate = () => {
    navigator.clipboard.writeText(discordMsgTemplate);
    setCopiedTemplate(true);
    setTimeout(() => setCopiedTemplate(false), 2500);
  };

  return (
    <>
      <div
        id={`account-card-${account.id}`}
        className="relative flex flex-col frosted-panel rounded-xl overflow-hidden shadow-xl hover:shadow-indigo-500/5 transition-all duration-300 hover:border-indigo-500/40 group"
      >
        {/* Top visual graphic area indicating Status */}
        <div className="relative h-44 overflow-hidden bg-slate-950">
          {/* Fallback pattern of strategic map */}
          <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-300 via-indigo-950 to-black" />

          <img
            src={activeImage}
            referrerPolicy="no-referrer"
            alt={`${account.title} preview image ${currentImageIndex + 1}`}
            className="w-full h-full object-cover opacity-75 group-hover:scale-105 transition-transform duration-500"
          />

          {imageList.length > 1 && (
            <div className="absolute inset-x-0 top-1/2 z-20 flex items-center justify-between px-3 -translate-y-1/2">
              <button
                onClick={handlePrevImage}
                type="button"
                className="rounded-full bg-slate-950/80 border border-white/10 p-2 text-white hover:bg-slate-900/90 transition-colors"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleNextImage}
                type="button"
                className="rounded-full bg-slate-950/80 border border-white/10 p-2 text-white hover:bg-slate-900/90 transition-colors"
                aria-label="Next image"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {imageList.length > 1 && (
            <div className="absolute bottom-3 left-3 right-3 z-20 flex justify-center gap-2">
              {imageList.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  type="button"
                  className={`w-2.5 h-2.5 rounded-full transition-transform ${index === currentImageIndex ? 'bg-cyan-400 scale-125' : 'bg-white/40'}`}
                  aria-label={`Go to image ${index + 1}`}
                />
              ))}
            </div>
          )}

          {/* Status Overlay Badge */}
          <div className="absolute top-3 left-3 z-10">
            {account.status === 'Available' && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-emerald-950/90 border border-emerald-500/50 text-emerald-300 backdrop-blur-sm">
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full mr-1.5 animate-pulse" />
                VERIFIED AVAILABLE
              </span>
            )}
            {account.status === 'Pending' && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-amber-950/90 border border-amber-500/50 text-amber-300 backdrop-blur-sm">
                <span className="w-1.5 h-1.5 bg-amber-400 rounded-full mr-1.5" />
                PENDING CLEARANCE
              </span>
            )}
            {account.status === 'Sold' && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-stone-900/90 border border-stone-600/50 text-stone-400 backdrop-blur-sm">
                SOLD SUCCESS
              </span>
            )}
          </div>

          {/* Nation emblem badge */}
          <div className="absolute top-3 right-3 z-10 bg-slate-900/90 backdrop-blur-sm px-2.5 py-1 rounded text-[11px] font-mono font-bold tracking-wider text-cyan-400 border border-white/5 uppercase flex items-center gap-1.5">
            <Sparkles className="w-3 h-3 text-cyan-400" />
            {account.nation}
          </div>

          {/* Bottom graphic label of levels */}
          <div className="absolute bottom-3 left-3 right-3 flex justify-between items-end">
            <div className={`p-1.5 px-3 rounded text-xs font-display font-black tracking-wider shadow-lg bg-gradient-to-r ${getAgeColor(account.age)} border uppercase`}>
              {account.age}
            </div>

            <div className="bg-slate-950/80 border border-cyan-500/30 p-2 rounded-lg flex items-center gap-1 shadow-md">
              <Star className="w-4 h-4 fill-cyan-400 text-cyan-400" />
              <span className="text-sm font-mono font-bold text-cyan-400 leading-none">Lv.{account.level}</span>
            </div>
          </div>
        </div>

        {/* Content Details Area */}
        <div className="p-5 flex-1 flex flex-col justify-between">
          <div>
            <h3 className="font-display font-semibold text-lg text-white group-hover:text-indigo-400 transition-colors leading-snug">
              {account.title}
            </h3>

            {/* Quick specifications breakdown */}
            <div className="grid grid-cols-2 gap-3.5 my-4 bg-slate-950/40 p-3 rounded-lg border border-white/5">
              <div className="space-y-0.5">
                <p className="text-[10px] uppercase tracking-wider font-mono text-gray-500">Crown Gold Reserve</p>
                <p className="text-xs font-bold font-mono text-cyan-400">👑 {account.crowns.toLocaleString()} Crowns</p>
              </div>
              <div className="space-y-0.5">
                <p className="text-[10px] uppercase tracking-wider font-mono text-gray-500">Museum Buffs</p>
                <div className="flex gap-2">
                  <span className="text-[11px] font-mono text-rose-400 flex items-center gap-0.5">
                    <Flame className="w-3 h-3" />+{account.offensiveBoost}%
                  </span>
                  <span className="text-[11px] font-mono text-blue-400 flex items-center gap-0.5">
                    <Shield className="w-3 h-3" />+{account.defensiveBoost}%
                  </span>
                </div>
              </div>
            </div>

            {/* Micro bullet-points list */}
            <ul className="space-y-1.5 text-xs text-gray-400 mb-5">
              {account.sellingPoints.slice(0, 3).map((pt, i) => (
                <li key={i} className="flex items-start text-left">
                  <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400 mt-0.5 mr-2 shrink-0" />
                  <span className="truncate">{pt}</span>
                </li>
              ))}
              {account.sellingPoints.length > 3 && (
                <li className="text-[11px] text-indigo-300/70 italic mt-1 font-sans pl-5 text-left">
                  + {account.sellingPoints.length - 3} more elite legendary details...
                </li>
              )}
            </ul>
          </div>

          {/* Action buttons */}
          <div className="pt-3 border-t border-white/5 flex items-center justify-between gap-2.5">
            <div>
              <p className="text-[10px] uppercase tracking-wider font-mono text-gray-400 text-left">Safe Direct Price</p>
              <p className="text-xl font-bold font-mono text-white text-left">
                ${account.price} <span className="text-[10px] font-sans text-indigo-400 font-normal leading-3 block">No platform commission</span>
              </p>
            </div>

            <div className="flex gap-2">
              <button
                id={`btn-details-${account.id}`}
                onClick={() => setShowDetailModal(true)}
                className="px-3.5 py-2 bg-white/5 border border-white/10 hover:border-indigo-400 rounded-lg text-xs font-semibold text-gray-300 hover:text-white transition-all duration-200 cursor-pointer"
              >
                Inspect
              </button>

              <button
                id={`btn-contact-${account.id}`}
                onClick={() => onContact(account)}
                disabled={account.status === 'Sold'}
                className="flex items-center space-x-1 px-3.5 py-2 rounded-lg text-xs font-semibold bg-gradient-to-r from-indigo-650 to-cyan-550 hover:from-indigo-600 hover:to-cyan-450 disabled:bg-slate-800 disabled:text-slate-500 text-white transition-colors shadow-md cursor-pointer"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Secure Trade</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* INSPECT DETAIL MODAL */}
      {showDetailModal && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-black/85 backdrop-blur-md animate-fade-in" id="inspect-modal-backdrop">
          <div className="relative w-full sm:max-w-2xl frosted-panel-strong rounded-t-2xl sm:rounded-xl overflow-hidden shadow-2xl flex flex-col" style={{maxHeight: '92dvh'}}>

            {/* Header image and close */}
            <div className="relative h-44 bg-slate-950">
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent z-10" />
              <img
                src={activeImage}
                referrerPolicy="no-referrer"
                alt={`${account.title} detail image`}
                className="w-full h-full object-cover opacity-50"
              />
              <button
                onClick={() => setShowDetailModal(false)}
                className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-slate-900/90 text-gray-400 hover:text-white flex items-center justify-center border border-white/10 transition-colors cursor-pointer text-lg font-bold"
              >
                ✕
              </button>

              <div className="absolute bottom-4 left-6 right-6 z-20">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className={`px-2.5 py-0.5 rounded text-[10px] font-mono tracking-widest uppercase font-black bg-gradient-to-r ${getAgeColor(account.age)} border`}>
                    {account.age}
                  </span>
                  <span className="bg-slate-900/90 px-2 py-0.5 rounded text-xs font-mono text-cyan-400 border border-white/5">
                    Level {account.level}
                  </span>
                </div>
                <h3 className="font-display font-bold text-xl sm:text-2xl text-white">
                  {account.title}
                </h3>
              </div>
            </div>

            {/* Scrollable details view */}
            <div className="p-6 overflow-y-auto space-y-6 flex-1 text-left">

              {/* Core attributes grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-slate-900/40 p-4 rounded-lg border border-white/5">
                <div>
                  <span className="text-[10px] text-gray-400 uppercase tracking-widest font-mono">Nation</span>
                  <p className="font-bold text-sm text-cyan-400 uppercase">{account.nation}</p>
                </div>
                <div>
                  <span className="text-[10px] text-gray-500 uppercase tracking-widest font-mono">Crowns</span>
                  <p className="font-bold text-sm text-white">👑 {account.crowns.toLocaleString()}</p>
                </div>
                <div>
                  <span className="text-[10px] text-gray-500 uppercase tracking-widest font-mono">Offense Power</span>
                  <p className="font-bold text-sm text-rose-400 flex items-center gap-1">
                    <Flame className="w-4 h-4 shrink-0" />+{account.offensiveBoost}%
                  </p>
                </div>
                <div>
                  <span className="text-[10px] text-gray-500 uppercase tracking-widest font-mono">Defense Power</span>
                  <p className="font-bold text-sm text-blue-400 flex items-center gap-1">
                    <Shield className="w-4 h-4 shrink-0" />+{account.defensiveBoost}%
                  </p>
                </div>
              </div>

              {/* Unique Key Selling Points */}
              <div>
                <h4 className="font-display text-xs tracking-wider uppercase font-extrabold text-indigo-300 mb-2.5 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-indigo-450 rounded-full" />
                  Elite Specifications & Assets
                </h4>
                <ul className="space-y-2">
                  {account.sellingPoints.map((pt, i) => (
                    <li key={i} className="flex items-start text-xs text-gray-300">
                      <span className="text-cyan-405 font-bold mr-2">✦</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Wonders & Generals row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="bg-slate-950/40 p-3.5 rounded-lg border border-white/5">
                  <h5 className="font-display font-bold text-xs text-slate-100 text-left uppercase tracking-wider mb-2 border-b border-white/5 pb-1 flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5 text-indigo-400" /> Map Wonders
                  </h5>
                  <div className="flex flex-wrap gap-1.5">
                    {account.activeWonders.map((w, index) => (
                      <span key={index} className="text-[11px] bg-slate-900 border border-white/5 px-2.5 py-1 rounded text-gray-300">
                        🏛️ {w}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-slate-950/40 p-3.5 rounded-lg border border-white/5">
                  <h5 className="font-display font-bold text-xs text-slate-100 text-left uppercase tracking-wider mb-2 border-b border-white/5 pb-1 flex items-center gap-1.5">
                    <Star className="w-3.5 h-3.5 text-cyan-400" /> Active Generals
                  </h5>
                  <div className="flex flex-wrap gap-1.5">
                    {account.generals.length > 0 ? (
                      account.generals.map((g, index) => (
                        <span key={index} className="text-[11px] bg-slate-900 border border-white/5 px-2.5 py-1 rounded text-gray-300">
                          🛡️ {g}
                        </span>
                      ))
                    ) : (
                      <span className="text-xs text-gray-500 italic">No custom Generals researched</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Museum detail artifact view */}
              {account.museumArtifacts && account.museumArtifacts.length > 0 && (
                <div className="bg-[#171c1f]/40 border border-cyan-950/50 p-4 rounded-lg">
                  <h5 className="font-display font-bold text-xs text-cyan-400 uppercase tracking-widest mb-2.5 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" /> Equipped Legendary Museum Artifacts
                  </h5>
                  <ul className="space-y-1.5">
                    {account.museumArtifacts.map((art, index) => (
                      <li key={index} className="text-xs font-mono text-cyan-200/90 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full" />
                        {art}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Safety notice disclaimer */}
              <div className="bg-indigo-950/20 border border-indigo-500/10 p-3.5 rounded-lg text-xs text-slate-350 flex items-start gap-2.5">
                <ShieldAlert className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold mb-0.5">Verified Safe Guard Transfer Guarantee</p>
                  <p className="text-gray-400">This account is fully secured under our 100% decoupling standard to minimize risk. Hand-over includes full proof and unlinking, handled live over Discord with prompt response.</p>
                </div>
              </div>

            </div>

            {/* Sticky Action Footer inside Modal */}
            <div className="bg-slate-950/90 border-t border-white/5 p-4 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
              <div>
                <p className="text-[10px] text-gray-400 uppercase tracking-wider font-mono">Consolidated Price</p>
                <p className="text-xl font-bold font-mono text-white">${account.price} USD</p>
              </div>

              <div className="flex flex-col sm:flex-row gap-2">
                <button
                  onClick={handleCopyDiscordTemplate}
                  className="flex items-center justify-center space-x-1 px-4 py-2.5 rounded-lg text-xs font-mono bg-white/5 hover:bg-white/10 text-indigo-300 border border-white/10 transition-colors cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{copiedTemplate ? 'Copied Template!' : 'Copy Discord Msg'}</span>
                </button>

                <button
                  onClick={() => {
                    setShowDetailModal(false);
                    onContact(account);
                  }}
                  className="flex items-center justify-center space-x-1.5 px-5 py-2.5 rounded-lg text-xs font-semibold bg-indigo-650 hover:bg-indigo-600 text-white transition-colors shadow-lg cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Request Safe Trade</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      )}
    </>
  );
}
