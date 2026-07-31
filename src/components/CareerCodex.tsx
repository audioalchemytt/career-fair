import React, { useState } from 'react';
import { CAREER_PATHS } from '../data/careerPaths';
import { CareerPath, CareerCategory } from '../types/game';
import { Sparkles, BookOpen, Lock, X } from 'lucide-react';

interface CareerCodexProps {
  collectedGemIds: string[];
  onClose: () => void;
  onSelectCareer: (career: CareerPath) => void;
}

export const CareerCodex: React.FC<CareerCodexProps> = ({
  collectedGemIds,
  onClose,
  onSelectCareer
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const allCareers = Object.values(CAREER_PATHS);
  const categories = ['All', 'Cloud', 'AI & Data', 'Security', 'Software Dev', 'Infrastructure', 'Architecture'];

  const filtered = selectedCategory === 'All'
    ? allCareers
    : allCareers.filter(c => c.category === selectedCategory);

  const unlockedCount = allCareers.filter(c => 
    collectedGemIds.some(id => id.includes(c.id) || c.id === id)
  ).length;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end bg-[#020617]/80 backdrop-blur-md animate-fadeIn">
      <div className="w-full max-w-2xl h-full bg-[#0f172a] border-l border-slate-800 flex flex-col text-slate-200 font-sans shadow-2xl shadow-slate-950/90">
        {/* Header */}
        <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-[#020617]">
          <div>
            <div className="flex items-center gap-2.5">
              <BookOpen className="w-5 h-5 text-emerald-400" />
              <h2 className="text-xl font-bold text-white tracking-tight">Career Pathways Journal</h2>
            </div>
            <p className="text-xs text-slate-400 mt-1 font-mono">
              Unlocked: <span className="text-emerald-400 font-bold">{unlockedCount} / {allCareers.length}</span>
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-[#0f172a] border border-slate-800 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Category Tabs */}
        <div className="p-4 border-b border-slate-800 flex gap-2 overflow-x-auto bg-[#020617]/50 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-semibold whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-white text-slate-950 shadow-md font-bold'
                  : 'bg-[#0f172a] border border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* List of Careers */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1">
          {filtered.map((career) => {
            const isUnlocked = collectedGemIds.some(id => id.includes(career.id) || career.id === id);

            return (
              <div
                key={career.id}
                onClick={() => isUnlocked && onSelectCareer(career)}
                className={`p-4 rounded-xl border transition-all ${
                  isUnlocked
                    ? 'bg-[#020617]/80 border-slate-800 hover:border-emerald-500/50 cursor-pointer shadow-lg'
                    : 'bg-[#020617]/30 border-slate-900 opacity-50'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center border border-slate-800 shrink-0"
                      style={{ backgroundColor: `${career.gemColor}20` }}
                    >
                      {isUnlocked ? (
                        <Sparkles className="w-5 h-5" style={{ color: career.gemColor }} />
                      ) : (
                        <Lock className="w-4 h-4 text-slate-600" />
                      )}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-emerald-400">
                          {career.category}
                        </span>
                        {!isUnlocked && (
                          <span className="text-[10px] text-slate-500 font-mono">Discover gem in forest</span>
                        )}
                      </div>
                      <h3 className="font-bold text-white text-base">{career.title}</h3>
                    </div>
                  </div>

                  {isUnlocked && (
                    <span className="text-xs text-emerald-400 font-mono font-semibold flex items-center gap-1 hover:underline">
                      View Pathway &rarr;
                    </span>
                  )}
                </div>

                <p className="text-xs text-slate-400 line-clamp-2 mt-1">{career.summary}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
