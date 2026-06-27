'use client';

import React, { useState } from 'react';
import { DomiNationsAccount, DomiNationsAge } from '../types';
import { ShieldCheck, Plus, Trash2, Edit2, Check, Key, Eye, HelpCircle, Save, X } from 'lucide-react';

interface OwnerPortalProps {
  accounts: DomiNationsAccount[];
  onSaveAccounts: (updated: DomiNationsAccount[]) => void;
  discordHandle: string;
  onSaveDiscord: (handle: string) => void;
  onClose: () => void;
}

export default function OwnerPortal({ accounts, onSaveAccounts, discordHandle, onSaveDiscord, onClose }: OwnerPortalProps) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [passwordInput, setPasswordInput] = useState<string>('');
  const [authError, setAuthError] = useState<string | null>(null);

  // New Listing creation state
  const [isAdding, setIsAdding] = useState<boolean>(false);
  const [newTitle, setNewTitle] = useState<string>('');
  const [newAge, setNewAge] = useState<DomiNationsAge>('Space Age');
  const [newLevel, setNewLevel] = useState<number>(240);
  const [newPrice, setNewPrice] = useState<number>(120);
  const [newCrowns, setNewCrowns] = useState<number>(7500);
  const [newNation, setNewNation] = useState<DomiNationsAccount['nation']>('Germans');
  const [newOffense, setNewOffense] = useState<number>(120);
  const [newDefense, setNewDefense] = useState<number>(100);
  const [newSellingPoints, setNewSellingPoints] = useState<string>('');
  const [newNotes, setNewNotes] = useState<string>('');
  const [newImage, setNewImage] = useState<string>('');
  const [newImages, setNewImages] = useState<string>('');

  // Editing direct Discord tag state
  const [tempDiscord, setTempDiscord] = useState<string>(discordHandle);
  const [savedDiscordFeedback, setSavedDiscordFeedback] = useState<boolean>(false);

  // Validate the developer access password
  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedPassword = passwordInput.trim();

    if (!trimmedPassword) {
      setAuthError('Enter an access key to continue.');
      return;
    }

    if (trimmedPassword === 'admin' || trimmedPassword === 'dominations') {
      setIsAuthenticated(true);
      setAuthError(null);
    } else {
      setAuthError('Access key incorrect. Try "admin" or "dominations".');
    }
  };

  // Create a brand new listing
  const handleAddAccount = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    // Split points into array
    const pointsList = newSellingPoints
      .split('\n')
      .map(p => p.trim())
      .filter(p => p.length > 0);

    const imageUrls = newImages
      .split('\n')
      .map(url => url.trim())
      .filter(url => url.length > 0);

    const fallbackPoints = pointsList.length > 0 ? pointsList : [
      'Verified individual owner account',
      'Fully unlinked credentials transfer ready'
    ];

    const newRec: DomiNationsAccount = {
      id: `dom-${Date.now()}`,
      title: newTitle,
      age: newAge,
      level: Number(newLevel),
      price: Number(newPrice),
      crowns: Number(newCrowns),
      nation: newNation,
      activeWonders: ['Acropolis', 'Versailles'],
      generals: ['Joan of Arc (Lvl 50)', 'Hannibal (Lvl 45)'],
      offensiveBoost: Number(newOffense),
      defensiveBoost: Number(newDefense),
      sellingPoints: fallbackPoints,
      discordUsername: tempDiscord,
      status: 'Available',
      museumArtifacts: [
        'Claymore Blade (+12% Infantry Attack)',
        'Strategic Relic (+15% Gold Refund)'
      ],
      notes: newNotes,
      imageUrls: imageUrls.length > 0 ? imageUrls : [newImage.trim() || 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800'],
      imageUrl: imageUrls.length > 0 ? imageUrls[0] : newImage.trim() || 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800'
    };

    onSaveAccounts([newRec, ...accounts]);
    setIsAdding(false);

    // Clear state
    setNewTitle('');
    setNewLevel(240);
    setNewPrice(120);
    setNewCrowns(7500);
    setNewSellingPoints('');
    setNewNotes('');
    setNewImage('');
    setNewImages('');
  };

  // Toggle listing availability status
  const handleToggleStatus = (id: string, status: DomiNationsAccount['status']) => {
    const updated = accounts.map(acc => {
      if (acc.id === id) {
        return { ...acc, status };
      }
      return acc;
    });
    onSaveAccounts(updated);
  };

  // Delete a listing
  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this listing from your showroom?')) {
      const updated = accounts.filter(acc => acc.id !== id);
      onSaveAccounts(updated);
    }
  };

  // Save customized Discord tag
  const handleUpdateDiscord = () => {
    onSaveDiscord(tempDiscord);
    setSavedDiscordFeedback(true);
    setTimeout(() => setSavedDiscordFeedback(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-3xl frosted-panel-strong rounded-xl overflow-hidden shadow-2xl my-8 flex flex-col max-h-[90vh]">

        {/* Header */}
        <div className="bg-slate-950/80 border-b border-white/5 p-5 flex justify-between items-center shrink-0">
          <div className="flex items-center space-x-3.5">
            <div className="p-2 bg-indigo-950/50 border border-indigo-505/30 rounded text-indigo-400">
              <Key className="w-5 h-5" />
            </div>
            <div className="text-left">
              <h3 className="font-display font-bold text-base text-white uppercase tracking-wider">
                Seller Control Panel
              </h3>
              <p className="font-mono text-[10px] text-indigo-305">Secure listing & settings manager</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:text-white rounded-lg hover:bg-slate-900 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Auth wall if not signed in */}
        {!isAuthenticated ? (
          <div className="p-8 max-w-md mx-auto text-center space-y-6 flex-1 flex flex-col justify-center animate-fade-in">
            <div className="inline-flex p-3 bg-indigo-950/30 border border-indigo-500/20 rounded-full text-indigo-400">
              <Key className="w-6 h-6" />
            </div>

            <div className="space-y-2">
              <h4 className="font-display text-lg font-bold text-white uppercase">Enter Owner Access Code</h4>
              <p className="text-xs text-gray-400">
                To manage listings, update prices, or change Discord contact information, authenticate with your control password.
              </p>
            </div>

            <form onSubmit={handleAuth} className="space-y-4 text-left">
              <div>
                <label className="block text-[10px] uppercase font-mono tracking-wider text-gray-400 mb-1">
                  Access Key Code
                </label>
                <input
                  type="password"
                  placeholder="Enter 'admin' or 'dominations' to test"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  className="w-full bg-slate-900/60 border border-white/10 rounded px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-450"
                  autoFocus
                />
              </div>

              {authError && (
                <p className="text-xs text-rose-400 font-mono text-center">
                  ⚠️ {authError}
                </p>
              )}

              <button
                type="submit"
                className="w-full py-2.5 bg-gradient-to-r from-indigo-650 to-cyan-550 hover:from-indigo-600 hover:to-cyan-450 text-white font-bold rounded text-xs uppercase tracking-wider transition-colors cursor-pointer"
              >
                Access Dashboard
              </button>
            </form>

            <p className="text-[10.5px] text-gray-500 font-sans">
              🔒 Safety Note: All adjustments are securely stored inside your browser's private `localStorage` buffer for instant, local sandbox demo persistence.
            </p>
          </div>
        ) : (
          /* Real Dashboard Controls Area */
          <div className="p-6 overflow-y-auto space-y-8 flex-1 text-left">

            {/* Seller Contact Adjuster */}
            <div className="bg-slate-900/40 border border-white/5 rounded-lg p-4">
              <h4 className="font-display text-xs tracking-wider uppercase font-extrabold text-indigo-300 mb-3 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-indigo-400" /> Global Discord Contact Handle
              </h4>

              <div className="flex flex-col sm:flex-row gap-3.5 items-end">
                <div className="flex-1 w-full space-y-1.5">
                  <label className="block text-[10px] font-mono tracking-wide text-gray-400">Your Discord Handle</label>
                  <input
                    type="text"
                    value={tempDiscord}
                    onChange={(e) => setTempDiscord(e.target.value)}
                    className="w-full bg-slate-950 border border-white/10 rounded px-3 py-1.5 text-xs text-white font-mono focus:outline-none focus:border-indigo-500"
                    placeholder="e.g. andrey_scott"
                  />
                </div>

                <button
                  type="button"
                  onClick={handleUpdateDiscord}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-550 text-white font-bold text-xs rounded transition-all shrink-0 flex items-center gap-1 cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5 flex shrink-0" />
                  <span>{savedDiscordFeedback ? 'Saved ✓' : 'Update Handle'}</span>
                </button>
              </div>
              <span className="text-[10px] text-gray-500 block mt-2">
                This handler sets the direct links and message builders that visitors click to coordinate safe escrows with you.
              </span>
            </div>

            {/* List and add block */}
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-white/5 pb-2">
                <h4 className="font-display font-bold text-sm text-stone-200 uppercase tracking-widest">
                  Live Showroom Catalog ({accounts.length})
                </h4>

                <button
                  onClick={() => setIsAdding(!isAdding)}
                  className="px-3.5 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded text-xs text-indigo-300 font-semibold flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{isAdding ? 'Show Active' : 'Create Listing'}</span>
                </button>
              </div>

              {/* Listing input Form */}
              {isAdding ? (
                <form onSubmit={handleAddAccount} className="bg-slate-950/40 border border-white/5 p-5 rounded-lg space-y-4 animate-fade-in">
                  <h5 className="font-display font-medium text-xs text-cyan-400 uppercase tracking-wider mb-2.5">
                    Launch New account listing
                  </h5>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="block text-[10px] font-mono text-gray-400">Title / Subject Badge</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Space Age Starter - British Loot Meta"
                        value={newTitle}
                        onChange={(e) => setNewTitle(e.target.value)}
                        className="w-full bg-slate-900/60 border border-white/10 rounded px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-400"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="block text-[10px] font-mono text-gray-400">Game Age Tier</label>
                      <select
                        value={newAge}
                        onChange={(e) => setNewAge(e.target.value as DomiNationsAge)}
                        className="w-full bg-slate-900/60 border border-white/10 rounded px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-400"
                      >
                        <option value="Industrial Age" className="bg-slate-950 text-white">Industrial Age</option>
                        <option value="Global Age" className="bg-slate-950 text-white">Global Age</option>
                        <option value="Cold War Age" className="bg-slate-950 text-white">Cold War Age</option>
                        <option value="Space Age" className="bg-slate-950 text-white">Space Age</option>
                        <option value="Digital Age" className="bg-slate-950 text-white">Digital Age</option>
                        <option value="Information Age" className="bg-slate-950 text-white">Information Age</option>
                        <option value="Drone Age" className="bg-slate-950 text-white">Drone Age</option>
                        <option value="Automation Age" className="bg-slate-950 text-white">Automation Age</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="block text-[10px] font-mono text-gray-400">Player Level (XP)</label>
                      <input
                        type="number"
                        value={newLevel}
                        onChange={(e) => setNewLevel(Number(e.target.value))}
                        className="w-full bg-slate-900/60 border border-white/10 rounded px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-400"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="block text-[10px] font-mono text-gray-400">Safe Retail Price ($ USD)</label>
                      <input
                        type="number"
                        value={newPrice}
                        onChange={(e) => setNewPrice(Number(e.target.value))}
                        className="w-full bg-slate-900/60 border border-white/10 rounded px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-400"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="block text-[10px] font-mono text-gray-400">Crowns Stockpile</label>
                      <input
                        type="number"
                        value={newCrowns}
                        onChange={(e) => setNewCrowns(Number(e.target.value))}
                        className="w-full bg-slate-900/60 border border-white/10 rounded px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-400"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="block text-[10px] font-mono text-gray-400">Active Civilization Nation</label>
                      <select
                        value={newNation}
                        onChange={(e) => setNewNation(e.target.value as DomiNationsAccount['nation'])}
                        className="w-full bg-slate-900/60 border border-white/10 rounded px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-400"
                      >
                        <option value="Germans" className="bg-slate-950 text-white">Germans (Offense Meta)</option>
                        <option value="French" className="bg-slate-950 text-white">French (Training Adv)</option>
                        <option value="British" className="bg-slate-950 text-white">British (Loot Farm)</option>
                        <option value="Koreans" className="bg-slate-950 text-white">Koreans (Library Defense)</option>
                        <option value="Romans" className="bg-slate-950 text-white">Romans (Troop Size)</option>
                        <option value="Greeks" className="bg-slate-950 text-white">Greeks (Refunds)</option>
                        <option value="Chinese" className="bg-slate-950 text-white">Chinese (Trade Goods)</option>
                        <option value="Japanese" className="bg-slate-950 text-white">Japanese (Bastion Wall)</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="block text-[10px] font-mono text-gray-400">Museum Attack Power (+%)</label>
                      <input
                        type="number"
                        value={newOffense}
                        onChange={(e) => setNewOffense(Number(e.target.value))}
                        className="w-full bg-slate-900/60 border border-white/10 rounded px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-400"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="block text-[10px] font-mono text-gray-400">Museum Defense Power (+%)</label>
                      <input
                        type="number"
                        value={newDefense}
                        onChange={(e) => setNewDefense(Number(e.target.value))}
                        className="w-full bg-slate-900/60 border border-white/10 rounded px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-400"
                      />
                    </div>
                  </div>

                  <div className="space-y-1 pt-1.5">
                    <label className="block text-[10px] font-mono text-gray-400">Selling Points (One per line)</label>
                    <textarea
                      rows={3}
                      placeholder="e.g. Double wall slots fully maxed&#10;Welsh Dragon Legendary Equipped&#10;Has all extra houses purchased"
                      value={newSellingPoints}
                      onChange={(e) => setNewSellingPoints(e.target.value)}
                      className="w-full bg-slate-900/60 border border-white/10 rounded p-2.5 text-xs text-white font-mono focus:outline-none focus:border-indigo-400"
                    />
                  </div>

                  <div className="space-y-2 pt-1">
                    <label className="block text-[10px] font-mono text-gray-400">Image URLs (one per line)</label>
                    <textarea
                      rows={3}
                      placeholder="https://images.unsplash.com/...\nhttps://images.unsplash.com/..."
                      value={newImages}
                      onChange={(e) => setNewImages(e.target.value)}
                      className="w-full bg-slate-900/60 border border-white/10 rounded p-2.5 text-xs text-white font-mono focus:outline-none focus:border-indigo-400"
                    />
                    <p className="text-[10px] text-gray-500">Leave blank to use the cover image field or default preview art.</p>
                  </div>
                  <div className="space-y-2 pt-1">
                    <label className="block text-[10px] font-mono text-gray-400">Fallback Cover Image URL (Optional)</label>
                    <input
                      type="url"
                      placeholder="e.g. https://images.unsplash.com/..."
                      value={newImage}
                      onChange={(e) => setNewImage(e.target.value)}
                      className="w-full bg-slate-900/60 border border-white/10 rounded px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-400"
                    />
                  </div>

                  <div className="pt-3 border-t border-white/5 flex justify-end gap-2.5">
                    <button
                      type="button"
                      onClick={() => setIsAdding(false)}
                      className="px-4 py-2 bg-white/5 border border-white/10 text-gray-405 hover:text-white rounded text-xs cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 bg-indigo-600 hover:bg-indigo-550 text-white font-bold rounded text-xs cursor-pointer"
                    >
                      Publish to Catalog
                    </button>
                  </div>
                </form>
              ) : (
                /* Manage Accounts Inventory table */
                <div className="border border-white/5 rounded-lg overflow-hidden bg-slate-950/65 max-h-80 overflow-y-auto">
                  <table className="w-full text-xs text-left text-gray-300">
                    <thead className="bg-[#101524] text-cyan-400 border-b border-white/5 font-mono uppercase text-[10px] tracking-wider sticky top-0">
                      <tr>
                        <th className="p-3">Overview Item</th>
                        <th className="p-3">Status Condition</th>
                        <th className="p-3 text-left">Price</th>
                        <th className="p-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {accounts.map(acc => (
                        <tr key={acc.id} className="hover:bg-slate-900/40 transition-colors">
                          <td className="p-3 font-medium">
                            <p className="text-white font-display font-semibold">{acc.title}</p>
                            <p className="text-[10px] font-mono text-gray-500">
                              {acc.age} • Level {acc.level} • {acc.nation}
                            </p>
                          </td>

                          <td className="p-3">
                            <select
                              value={acc.status}
                              onChange={(e) => handleToggleStatus(acc.id, e.target.value as DomiNationsAccount['status'])}
                              className="bg-slate-900 border border-white/10 text-xs rounded p-1 px-1.5 text-cyan-400 focus:outline-none"
                            >
                              <option value="Available" className="bg-slate-950 text-white">Available</option>
                              <option value="Pending" className="bg-slate-950 text-white">Pending</option>
                              <option value="Sold" className="bg-slate-950 text-white">Sold</option>
                            </select>
                          </td>

                          <td className="p-3 font-mono font-bold text-white text-left">
                            ${acc.price}
                          </td>

                          <td className="p-3 text-right">
                            <button
                              type="button"
                              onClick={() => handleDelete(acc.id)}
                              className="p-1.5 text-rose-500 hover:text-rose-400 hover:bg-rose-950/20 rounded transition-colors cursor-pointer"
                              title="Delete Listing"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                      {accounts.length === 0 && (
                        <tr>
                          <td colSpan={4} className="p-5 text-center text-gray-500 italic">
                            No listings in the catalog. Click "Create Listing" to initialize your first item.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

          </div>
        )}

        {/* Footer */}
        <div className="bg-slate-950 border-t border-white/5 p-4 text-center text-xs text-gray-500 shrink-0">
          🔑 Security Warning: Changes write directly into your browser's Local Storage engine and do not modify external production endpoints.
        </div>

      </div>
    </div>
  );
}
