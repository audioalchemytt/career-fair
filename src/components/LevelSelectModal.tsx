import React from 'react';
import { LEVELS } from '../data/levels';
import { LevelDefinition } from '../types/game';
import { Map, Sparkles, Trophy, X } from 'lucide-react';

interface LevelSelectModalProps {
  currentLevelId: number;
  unlockedLevelMax: number;
  onSelectLevel: (level: LevelDefinition) => void;
  onClose: () => void;
}

export const LevelSelectModal: React.FC<LevelSelectModalProps> = ({
  currentLevelId,
  unlockedLevelMax,
  onSelectLevel,
  onClose
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#020617]/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-[#0f172a] border border-slate-800 rounded-2xl shadow-2xl shadow-slate-950/80 p-6 text-slate-200 font-sans">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
              <Map className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white tracking-tight">Select Forest Realm</h2>
              <p className="text-xs text-slate-400 font-mono mt-0.5">Progress through Three.js levels to reveal career pathways</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-[#020617] border border-slate-800 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Level List Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-2">
          {LEVELS.map((level) => {
            const isUnlocked = level.id <= unlockedLevelMax;
            const isCurrent = level.id === currentLevelId;

            return (
              <div
                key={level.id}
                onClick={() => isUnlocked && onSelectLevel(level)}
                className={`p-4 rounded-xl border flex flex-col justify-between transition-all ${
                  isCurrent
                    ? 'bg-[#020617] border-emerald-500/60 ring-1 ring-emerald-500/40 text-emerald-100 shadow-lg'
                    : isUnlocked
                    ? 'bg-[#020617]/80 border-slate-800 hover:border-emerald-500/40 cursor-pointer shadow-md'
                    : 'bg-[#020617]/30 border-slate-900 opacity-40 cursor-not-allowed'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-emerald-400">
                      Realm 0{level.id}
                    </span>
                    {isCurrent && (
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                        Current
                      </span>
                    )}
                  </div>
                  <h3 className="font-bold text-white text-base mb-1">{level.title}</h3>
                  <p className="text-xs text-slate-400 line-clamp-2 mb-3">{level.description}</p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1 mb-3">
                    {level.targetConcepts.map((concept, idx) => (
                      <span key={idx} className="px-2 py-0.5 rounded bg-[#0f172a] border border-slate-800 text-[10px] font-mono text-slate-400">
                        {concept}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-xs text-slate-400 pt-2.5 border-t border-slate-800/80">
                    <span className="flex items-center gap-1 font-mono text-[11px]">
                      <Sparkles className="w-3.5 h-3.5 text-fuchsia-400" />
                      {level.gems.length} Career Gems
                    </span>
                    {isUnlocked ? (
                      <span className="text-emerald-400 font-mono text-xs font-semibold">Enter Realm &rarr;</span>
                    ) : (
                      <span className="text-slate-600 font-mono text-xs">Locked</span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
