'use client';

import React, { useState } from 'react';
import { SAFE_TRADE_STEPS } from '../data';
import { useApp } from '../context/AppContext';
import { ShieldCheck, ShieldAlert, Key, MessageSquare, AlertTriangle, CheckCircle, Smartphone, HelpCircle } from 'lucide-react';

export default function SecurityGuide() {
  const { discordHandle } = useApp();
  const [selectedScamScenario, setSelectedScamScenario] = useState<string | null>(null);

  const SCAM_SCENARIOS = [
    {
      id: 'scam-01',
      scenario: '\"Let me log in first to test troop levels, and I\'ll pay right after.\"',
      verdict: 'IMMEDIATE SCAM RISK',
      solution: 'Never allow a buyer to log in to the game before payment. Scammers will lock you out of your account by altering the linked Google Play, Game Center, or Supercell credentials or request direct verification codes from your phone/email. Instead, offer them a live Discord screenshare or send custom recorded video proof containing specific indicators of authenticity.',
      riskLevel: 'Critical'
    },
    {
      id: 'scam-02',
      scenario: '\"I\'ve sent the payment to your email, check your spam/promotions folder, it\'s just taking time.\"',
      verdict: 'PHISHING / FAKE RECEIPT RISK',
      solution: 'Always verify payment directly within your real banking, PayPal, or crypto wallet application. Do not trust emails that claim "payment pending" or show edited PDF transaction slips. Wait for the actual funds to be marked as fully settled/cleared.',
      riskLevel: 'High'
    },
    {
      id: 'scam-03',
      scenario: '\"Let\'s use a middleman I found on this new Discord server I\'m in!\"',
      verdict: 'IMPERSONATION / FAKE MID-MAN RISK',
      solution: 'Scammers frequently construct clone Discord servers with fake "reputation" bots and fake admin accounts to act as middlemen. Always insist on using universally recognized major trading platforms with dynamic rating metrics (like G2G, EpicNPC escrow, or direct direct verification from certified staff blocks with long historical authority).',
      riskLevel: 'Critical'
    }
  ];

  return (
    <section className="space-y-12 py-6 animate-fade-in text-left">
      
      {/* Visual Header */}
      <div className="frosted-panel p-8 rounded-xl text-center max-w-4xl mx-auto relative overflow-hidden">
        {/* Glow behind */}
        <div className="absolute -top-12 -left-12 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-12 -right-12 w-32 h-32 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="inline-flex p-3 bg-emerald-950/40 border border-emerald-500/40 rounded-full text-emerald-400 mb-4 shadow-lg shadow-emerald-900/15">
          <ShieldCheck className="w-8 h-8" />
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white uppercase">
          100% Safe Account Transfer Protocol
        </h2>
        <p className="mt-2 text-sm text-gray-350 max-w-xl mx-auto">
          DomiNations accounts hold multiple years of dedication. We enforce strict secure hand-over rules over Discord to prevent transaction risks for both parties.
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-4 text-xs font-mono text-gray-300">
          <span className="bg-slate-900/45 border border-white/5 px-3 py-1.5 rounded-full flex items-center gap-1.5">
            <Key className="w-3.5 h-3.5 text-cyan-400" /> Real-time Email Decoupled
          </span>
          <span className="bg-slate-900/45 border border-white/5 px-3 py-1.5 rounded-full flex items-center gap-1.5">
            <CheckCircle className="w-3.5 h-3.5 text-emerald-400" /> Inspected Wonders & Assets
          </span>
          <span className="bg-slate-900/45 border border-white/5 px-3 py-1.5 rounded-full flex items-center gap-1.5">
            <Smartphone className="w-3.5 h-3.5 text-blue-400" /> Device Bind Separation
          </span>
        </div>
      </div>

      {/* Sequential steps */}
      <div className="max-w-4xl mx-auto space-y-6">
        <h3 className="font-display text-lg tracking-wider text-slate-200 uppercase mb-4 border-b border-white/5 pb-1 flex items-center gap-2">
          <span className="w-2 h-2 bg-indigo-500 rounded-full" />
          The Safe Sandbox Transfer Cycle
        </h3>

        <div className="grid gap-4">
          {SAFE_TRADE_STEPS.map((step) => (
            <div 
              key={step.stepNumber} 
              className="flex flex-col sm:flex-row gap-4 p-5 rounded-lg bg-slate-950/40 border border-white/5 hover:border-indigo-400/30 transition-all duration-300"
            >
              <div className="flex items-center sm:items-start">
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-indigo-600 to-cyan-500 text-white flex items-center justify-center font-bold text-sm shrink-0 shadow-lg">
                  {step.stepNumber}
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="font-display font-bold text-sm text-white">
                    {step.title}
                  </h4>
                  {step.badge === 'TECHNICAL_SAFE' && (
                    <span className="text-[9px] font-mono tracking-widest bg-emerald-950/65 text-emerald-400 px-2 py-0.5 rounded uppercase border border-emerald-500/10">Technical Safe</span>
                  )}
                  {step.badge === 'AUTHENTICATION' && (
                    <span className="text-[9px] font-mono tracking-widest bg-cyan-950/65 text-cyan-400 px-2 py-0.5 rounded uppercase border border-cyan-500/10">Verification Live</span>
                  )}
                  {step.badge === 'SOCIALLY_SAFE' && (
                    <span className="text-[9px] font-mono tracking-widest bg-indigo-950/65 text-indigo-400 px-2 py-0.5 rounded uppercase border border-indigo-550/15">Secure Escrow</span>
                  )}
                </div>
                <p className="text-xs text-gray-400 leading-relaxed font-sans">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* INTERACTIVE TRANSACTION SAFETY SIMULATOR */}
      <div className="max-w-4xl mx-auto frosted-panel rounded-xl p-6 sm:p-8 space-y-6 relative overflow-hidden">
        <div className="flex items-start gap-4">
          <div className="p-2.5 bg-indigo-950/45 rounded-lg border border-indigo-500/20 text-indigo-400">
            <AlertTriangle className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h3 className="font-display font-bold text-lg text-white uppercase tracking-wider">
              Anti-Scam Interactive Advisor
            </h3>
            <p className="text-xs text-gray-400">
              Strategy games attract creative trading fraud. Test your situation below using our live appraiser simulator to see how to prevent credential theft.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-3.5 pt-2">
          {SCAM_SCENARIOS.map((scam) => (
            <button
              key={scam.id}
              onClick={() => setSelectedScamScenario(scam.id)}
              className={`p-4 rounded-lg text-left border transition-all text-xs flex flex-col justify-between cursor-pointer ${
                selectedScamScenario === scam.id 
                  ? 'bg-rose-950/30 border-rose-500/50 shadow-md shadow-rose-950/20' 
                  : 'bg-slate-950/40 border-white/10 hover:border-indigo-400/30 hover:bg-white/5'
              }`}
            >
              <span className="italic block text-gray-300 font-serif mb-4 leading-relaxed">
                {scam.scenario}
              </span>
              
              <div className="flex items-center justify-between pt-2 border-t border-white/5 w-full text-[10px] font-bold tracking-wider uppercase">
                <span className="text-rose-400">Analyze Risk</span>
                <span className="text-gray-500">➜</span>
              </div>
            </button>
          ))}
        </div>

        {/* Selected Scenarios Response */}
        {selectedScamScenario ? (
          <div className="p-5 rounded-lg bg-rose-950/20 border border-rose-500/20 text-left space-y-2 animate-fade-in">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-widest bg-rose-900/50 text-rose-300 border border-rose-500/30">
                {SCAM_SCENARIOS.find(s => s.id === selectedScamScenario)?.verdict}
              </span>
              <span className="text-xs text-gray-500 font-mono">
                Risk Rating: {SCAM_SCENARIOS.find(s => s.id === selectedScamScenario)?.riskLevel}
              </span>
            </div>
            
            <p className="text-xs font-medium text-rose-220">
              {SCAM_SCENARIOS.find(s => s.id === selectedScamScenario)?.scenario}
            </p>
            
            <p className="text-xs text-gray-350 leading-relaxed pt-1.5 border-t border-rose-955/20">
              <strong className="text-white">Safety Solution:</strong> {SCAM_SCENARIOS.find(s => s.id === selectedScamScenario)?.solution}
            </p>
          </div>
        ) : (
          <div className="p-5 text-center rounded-lg border border-dashed border-white/10 text-xs text-gray-500 bg-slate-950/30">
            💡 Select an interactive threat scenario above to inspect our safe transaction analysis.
          </div>
        )}

        {/* Closing Escrow advice */}
        <div className="pt-4 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs">
          <p className="text-gray-400 text-center sm:text-left">
            Have questions about payment handlers like Wise, TradeSafe, or Cryp-transfer? Contact {discordHandle} on Discord live.
          </p>
          <a
            href={`https://discord.com/users/${discordHandle}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 bg-indigo-950/60 hover:bg-indigo-900/80 border border-indigo-500/30 rounded text-indigo-300 font-mono text-xs flex items-center gap-1.5 transition-colors shrink-0 cursor-pointer"
          >
            <MessageSquare className="w-3.5 h-3.5 text-indigo-400" />
            <span>DM {discordHandle}</span>
          </a>
        </div>

      </div>

    </section>
  );
}
