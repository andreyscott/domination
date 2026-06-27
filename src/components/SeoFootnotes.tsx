import React from 'react';
import { BookOpen } from 'lucide-react';
import { SEO_ARTICLES } from '../data';

export default function SeoFootnotes() {
  return (
    <div className="mt-20 pt-10 border-t border-white/10 text-left">
      <div className="max-w-4xl mx-auto space-y-6">
        <h3 className="font-display font-medium text-sm tracking-widest text-indigo-400 uppercase flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-cyan-400" /> DomiNations Ultimate Safe-Trade & Evaluation Guide
        </h3>

        <p className="text-xs text-gray-400 leading-relaxed">
          DomiNations, designed by Big Huge Games, tasks players with micro-managing historically rich civilizations from the Stone Age up to the Automation Era. Building up high-level war coalitions and museum structures takes vast quantities of refinery steel, food resources, and library times. Here is how expert players rate and trade account valuation in 2026.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {SEO_ARTICLES.map((art, idx) => (
            <div key={idx} className="frosted-panel p-5 rounded-lg space-y-3.5">
              <h4 className="font-display font-bold text-xs text-slate-100 uppercase tracking-wide border-b border-white/5 pb-1.5">
                {art.title}
              </h4>
              <p className="text-[11px] text-gray-400 italic">
                {art.intro}
              </p>
              <div className="space-y-3.5">
                {art.sections.map((sec, sIdx) => (
                  <div key={sIdx} className="space-y-1">
                    <h5 className="font-mono text-[10px] text-cyan-400 uppercase font-bold">{sec.header}</h5>
                    <p className="text-[11px] text-gray-400 leading-normal">{sec.content}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Keyword tags block */}
        <div className="bg-white/2 p-4 rounded border border-dashed border-white/10 text-[10.5px] text-gray-400 leading-relaxed">
          <span className="font-bold text-gray-300 font-mono">SEO indexing targets: </span>
          <em>buy dominations account, buy space age dominations accounts, info age dominations level 280, sell dominations accounts safely, buy dominations crowns, supercell strategy games, big huge game base structures, discord escrow middlemen trade, tax free strategy accounts, G2G EpicNPC.</em>
        </div>
      </div>
    </div>
  );
}
