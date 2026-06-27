'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useApp } from '../context/AppContext';
import { Award, Star, Flame, Shield, TrendingUp, HelpCircle, ArrowRight, MessageSquare } from 'lucide-react';
import { DomiNationsAge } from '../types';

export default function AppraisalCalculator() {
  const { discordHandle } = useApp();
  const [selectedAge, setSelectedAge] = useState<DomiNationsAge>('Space Age');
  const [level, setLevel] = useState<number>(230);
  const [crowns, setCrowns] = useState<number>(10000);
  const [universityResearch, setUniversityResearch] = useState<number>(65);
  const [hasMuseumLegendary, setHasMuseumLegendary] = useState<boolean>(true);
  
  // Computed values states
  const [valuationBreakdown, setValuationBreakdown] = useState({
    baseAgeWorth: 0,
    levelWorth: 0,
    crownWorth: 0,
    scienceWorth: 0,
    legendaryWorth: 0,
    totalValue: 0
  });

  // Calculate whenever parameters change
  useEffect(() => {
    // 1. Age multiplier baseline
    let ageWorth = 25;
    switch (selectedAge) {
      case 'Industrial Age': ageWorth = 15; break;
      case 'Global Age': ageWorth = 30; break;
      case 'Cold War Age': ageWorth = 55; break;
      case 'Space Age': ageWorth = 90; break;
      case 'Digital Age': ageWorth = 135; break;
      case 'Information Age': ageWorth = 185; break;
      case 'Drone Age': ageWorth = 240; break;
      case 'Automation Age': ageWorth = 310; break;
    }

    // 2. Level increments
    const levelWorth = level * 0.45;

    // 3. Crowns (convertible directly, ~4000 crowns adds approx $15 in game broker value)
    const crownWorth = crowns * 0.0035;

    // 4. University / Library research coverage
    const scienceWorth = (universityResearch / 100) * 45;

    // 5. Museum Legendaries
    const legendaryWorth = hasMuseumLegendary ? 30 : 0;

    const totalValue = Math.round(ageWorth + levelWorth + crownWorth + scienceWorth + legendaryWorth);

    setValuationBreakdown({
      baseAgeWorth: Math.round(ageWorth),
      levelWorth: Math.round(levelWorth),
      crownWorth: Math.round(crownWorth),
      scienceWorth: Math.round(scienceWorth),
      legendaryWorth,
      totalValue
    });
  }, [selectedAge, level, crowns, universityResearch, hasMuseumLegendary]);

  // Adjust suggested level constraints based on standard age configurations
  const handleAgeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const age = e.target.value as DomiNationsAge;
    setSelectedAge(age);
    // Auto adjust typical level brackets to maintain realism
    switch (age) {
      case 'Industrial Age': setLevel(130); break;
      case 'Global Age': setLevel(170); break;
      case 'Cold War Age': setLevel(200); break;
      case 'Space Age': setLevel(230); break;
      case 'Digital Age': setLevel(265); break;
      case 'Information Age': setLevel(290); break;
      case 'Drone Age': setLevel(315); break;
      case 'Automation Age': setLevel(340); break;
    }
  };

  return (
    <section className="space-y-10 py-6 animate-fade-in text-left">
      
      {/* Visual Header */}
      <div className="max-w-4xl mx-auto space-y-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-indigo-500/10 border border-indigo-500/20 rounded-lg text-indigo-400">
            <TrendingUp className="w-5 h-5" />
          </div>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-white uppercase tracking-wider">
            DomiNations Account Worth Calculator
          </h2>
        </div>
        <p className="text-xs text-gray-350">
          Curious how much your DomiNations account or our showroom items are worth in the trade market? Enter key parameters below to generate a transparent valuation appraise sheet based on 2026 direct trading metrics.
        </p>
      </div>

      <div className="max-w-4xl mx-auto grid md:grid-cols-12 gap-8">
        
        {/* Input Parameters panel (left Side) */}
        <div className="md:col-span-7 frosted-panel p-6 rounded-xl space-y-6">
          <h3 className="font-display font-semibold text-xs tracking-wider uppercase text-indigo-300 border-b border-white/5 pb-2.5">
            Account Specifications
          </h3>

          {/* Age Selection */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-gray-300 font-mono">
              1. Current Civilization Age Tier
            </label>
            <select
              value={selectedAge}
              onChange={handleAgeChange}
              className="w-full bg-slate-900/60 border border-white/10 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-400 font-sans"
            >
              <option value="Industrial Age" className="bg-slate-950">Industrial Age</option>
              <option value="Global Age" className="bg-slate-950">Global Age</option>
              <option value="Cold War Age" className="bg-slate-950">Cold War Age</option>
              <option value="Space Age" className="bg-slate-950">Space Age</option>
              <option value="Digital Age" className="bg-slate-950">Digital Age</option>
              <option value="Information Age" className="bg-slate-950">Information Age</option>
              <option value="Drone Age" className="bg-slate-950">Drone Age</option>
              <option value="Automation Age" className="bg-slate-950">Automation Age</option>
            </select>
            <span className="text-[10px] text-gray-500 block">
              Higher Age unlocks military capacity, oil refineries, and library upgrade tiers.
            </span>
          </div>

          {/* Level slider */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-mono">
              <label className="font-semibold text-gray-300">2. Player Level (XP)</label>
              <span className="text-cyan-400 font-bold bg-slate-950/60 px-2.5 py-0.5 rounded border border-white/5">
                Lv. {level}
              </span>
            </div>
            <input
              type="range"
              min="80"
              max="380"
              value={level}
              onChange={(e) => setLevel(Number(e.target.value))}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
            <span className="text-[10px] text-gray-500 block">
              XP level proves structure upgrades, wall completions, and general defensive layout.
            </span>
          </div>

          {/* Crown stock input */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-gray-300 font-mono">
              3. Crowns Stockpile Balance
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-2.5 text-xs text-amber-500">👑</span>
              <input
                type="number"
                min="0"
                max="999000"
                value={crowns}
                onChange={(e) => setCrowns(Math.max(0, Number(e.target.value)))}
                className="w-full bg-slate-900/60 border border-white/10 rounded pl-10 pr-3 py-2 text-xs text-white font-mono focus:outline-none focus:border-indigo-400"
              />
            </div>
            <span className="text-[10px] text-gray-500 block">
              Premium crowns represent immediate build bypasses and buyable assets.
            </span>
          </div>

          {/* University research coverage */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-mono">
              <label className="font-semibold text-gray-300">4. University & Library Core Research %</label>
              <span className="text-cyan-400 font-bold font-mono">
                {universityResearch}% Complete
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={universityResearch}
              onChange={(e) => setUniversityResearch(Number(e.target.value))}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"
            />
            <span className="text-[10px] text-gray-500 block">
              Determines essential technology multipliers (Infantry speed, tank HP, fighter cooldowns).
            </span>
          </div>

          {/* Museum Artifact toggle */}
          <div className="p-3 bg-slate-900/40 rounded-lg border border-white/5 flex items-center justify-between">
            <div className="text-left space-y-0.5">
              <label className="block text-xs font-semibold text-gray-350">
                Armed with 3-Star Legendary Artifact?
              </label>
              <span className="text-[10px] text-gray-500 block">
                Whether the account museum contains legendary armor or weapons.
              </span>
            </div>
            <input
              type="checkbox"
              checked={hasMuseumLegendary}
              onChange={(e) => setHasMuseumLegendary(e.target.checked)}
              className="w-4.5 h-4.5 accent-indigo-500 cursor-pointer"
            />
          </div>

        </div>

        {/* Diagnostic Worth Output (right Side) */}
        <div className="md:col-span-5 frosted-panel border border-indigo-500/30 p-6 rounded-xl flex flex-col justify-between shadow-2xl relative overflow-hidden">
          {/* Subtle watermark */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%__50%,_rgba(99,102,241,0.06)_0%,_transparent_75%)] pointer-events-none" />
          
          <div className="space-y-5">
            <div className="text-center">
              <span className="font-mono text-[9px] tracking-widest text-[#be9f65] uppercase font-bold block">Consolidated Evaluation Worth</span>
              <p className="text-3xl font-display font-black text-white mt-1 border-b border-white/5 pb-3" id="appraiser-calc-total">
                ${valuationBreakdown.totalValue} <span className="text-xs font-sans text-gray-400 font-normal">USD</span>
              </p>
            </div>

            {/* Price breakdown details list */}
            <div>
              <h4 className="font-mono text-[10px] text-gray-500 uppercase font-bold tracking-wider mb-2.5 text-center">Value Accrual Sheet</h4>
              
              <div className="space-y-2 text-xs font-mono">
                <div className="flex justify-between text-gray-300">
                  <span className="text-left">Civilization Age Base:</span>
                  <span className="text-right text-indigo-300 font-bold">+${valuationBreakdown.baseAgeWorth}</span>
                </div>
                <div className="flex justify-between text-gray-300">
                  <span className="text-left">Player Level weight:</span>
                  <span className="text-right text-indigo-300 font-bold">+${valuationBreakdown.levelWorth}</span>
                </div>
                <div className="flex justify-between text-gray-300">
                  <span className="text-left">Crown Reserve worth:</span>
                  <span className="text-right text-indigo-300 font-bold">+${valuationBreakdown.crownWorth}</span>
                </div>
                <div className="flex justify-between text-gray-300">
                  <span className="text-left">Science & Technology:</span>
                  <span className="text-right text-cyan-400 font-bold">+${valuationBreakdown.scienceWorth}</span>
                </div>
                <div className="flex justify-between text-gray-300">
                  <span className="text-left">Equipped Legendaries:</span>
                  <span className="text-right text-purple-400 font-bold">+${valuationBreakdown.legendaryWorth}</span>
                </div>

                <div className="pt-2 border-t border-dashed border-white/10 text-[10px] text-gray-500 leading-normal font-sans text-left">
                  ⚠️ Note: Typical broker platforms add a 15% - 25% transaction fee on top of this estimate. Our direct Discord market is 100% tax-free!
                </div>
              </div>
            </div>

            {/* Smart appraisal suggestion block */}
            <div className="bg-slate-950/40 border border-white/5 p-3.5 rounded-lg text-left">
              <h5 className="font-display text-[11px] font-bold text-cyan-400 flex items-center gap-1.5 mb-1">
                <Award className="w-4 h-4 text-indigo-400" /> Market Matching Advice
              </h5>
              <p className="text-[11px] text-gray-400 leading-relaxed">
                {valuationBreakdown.totalValue < 120 
                  ? 'A great starter or farming benchmark. Ready for alliance secondary support.' 
                  : 'An elite offensive configuration. Skip multiple years of refinery waiting times!'}
                {' '}Check out our catalog to purchase fully pre-configured accounts at significant price discounts relative to typical retail worth!
              </p>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-white/5 space-y-2.5">
            <Link
              href="/"
              className="w-full py-2.5 bg-gradient-to-r from-indigo-650 to-cyan-550 hover:from-indigo-600 hover:to-cyan-450 text-white font-bold rounded-lg text-xs tracking-wider uppercase transition-colors flex items-center justify-center gap-2 shadow-lg cursor-pointer animate-pulse text-center block"
            >
              <span>Explore Direct Listings</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <a
              href={`https://discord.com/users/${discordHandle}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2 bg-white/5 hover:bg-white/10 text-indigo-200 border border-white/10 rounded-lg text-xs font-mono font-bold flex items-center justify-center gap-2 transition-all block text-center cursor-pointer"
            >
              <MessageSquare className="w-3.5 h-3.5 text-indigo-400" />
              <span>Request Custom Appraisal</span>
            </a>
          </div>

        </div>

      </div>

    </section>
  );
}
