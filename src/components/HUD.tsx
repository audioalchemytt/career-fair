import React from 'react';
import { PlayerState, LevelDefinition } from '../types/game';
import { Sparkles, Heart, Pause, BookOpen, Volume2, VolumeX, Map, Coins } from 'lucide-react';

interface HUDProps {
  level: LevelDefinition;
  player: PlayerState;
  collectedCount: number;
  totalGemsInLevel: number;
  isMuted: boolean;
  onToggleMute: () => void;
  onPause: () => void;
  onOpenCodex: () => void;
  onOpenLevelSelect: () => void;
}

export const HUD: React.FC<HUDProps> = ({
  level,
  player,
  collectedCount,
  totalGemsInLevel,
  isMuted,
  onToggleMute,
  onPause,
  onOpenCodex,
  onOpenLevelSelect
}) => {
  return (
    <div className="absolute inset-x-0 top-0 p-4 sm:p-6 flex justify-between items-start pointer-events-none select-none z-30 font-sans">
      {/* Left Column: Player Hearts & Rupees */}
      <div className="flex flex-col gap-2.5 pointer-events-auto">
        {/* Cat Badge, Hearts & Rupees */}
        <div className="flex items-center gap-3 bg-[#0f172a]/95 border border-slate-800/90 backdrop-blur-md px-4 py-2.5 rounded-xl shadow-xl shadow-slate-950/50">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-lg shrink-0">
            🐱
          </div>
          {/* Heart Container */}
          <div className="flex gap-1.5">
            {Array.from({ length: player.maxHearts }).map((_, i) => (
              <Heart
                key={i}
                className={`w-5 h-5 transition-colors ${
                  i < player.hearts
                    ? 'text-rose-500 fill-rose-500 drop-shadow-[0_0_8px_rgba(244,63,94,0.6)] animate-pulse'
                    : 'text-slate-700'
                }`}
              />
            ))}
          </div>

          <div className="h-4 w-px bg-slate-800 mx-1" />

          {/* Rupees */}
          <div className="flex items-center gap-1.5 text-xs font-mono text-emerald-400 font-bold">
            <Coins className="w-4 h-4 text-emerald-400 fill-emerald-400/20" />
            <span className="text-white text-sm">{player.rupees}</span>
          </div>

          <div className="h-4 w-px bg-slate-800 mx-1" />

          <div className="text-xs font-mono text-emerald-400 font-semibold tracking-wide">
            XP <span className="text-white font-bold ml-0.5">{player.xp}</span>
          </div>
        </div>

        {/* Level Name & Gem Counter */}
        <div className="flex items-center gap-3 bg-[#0f172a]/95 border border-slate-800/90 backdrop-blur-md px-4 py-2 rounded-xl shadow-xl shadow-slate-950/50 text-xs">
          <div className="flex flex-col">
            <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 font-bold">Zelda RPG Realm</span>
            <span className="font-semibold text-slate-100">{level.title}</span>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono font-bold text-xs ml-auto">
            <Sparkles className="w-3.5 h-3.5 text-fuchsia-400" />
            {collectedCount}/{totalGemsInLevel}
          </div>
        </div>
      </div>

      {/* Right Column: Menu Control Buttons */}
      <div className="flex gap-2 pointer-events-auto">
        {/* Career Journal Codex */}
        <button
          onClick={onOpenCodex}
          className="px-3.5 py-2.5 rounded-xl bg-[#0f172a]/90 border border-slate-800 hover:border-emerald-500/40 backdrop-blur-md text-emerald-400 hover:text-emerald-300 shadow-xl active:scale-95 transition-all flex items-center gap-2 text-xs font-medium"
          aria-label="Open Career Journal"
        >
          <BookOpen className="w-4 h-4 text-emerald-400" />
          <span className="hidden sm:inline font-mono tracking-wide">Codex</span>
        </button>

        {/* Level Select */}
        <button
          onClick={onOpenLevelSelect}
          className="p-2.5 rounded-xl bg-[#0f172a]/90 border border-slate-800 hover:border-slate-700 backdrop-blur-md text-slate-300 hover:text-white shadow-xl active:scale-95 transition-all"
          aria-label="Select Level"
        >
          <Map className="w-4 h-4" />
        </button>

        {/* Mute Toggle */}
        <button
          onClick={onToggleMute}
          className="p-2.5 rounded-xl bg-[#0f172a]/90 border border-slate-800 hover:border-slate-700 backdrop-blur-md text-slate-300 hover:text-white shadow-xl active:scale-95 transition-all"
          aria-label="Toggle Mute"
        >
          {isMuted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
        </button>

        {/* Pause */}
        <button
          onClick={onPause}
          className="p-2.5 rounded-xl bg-[#0f172a]/90 border border-slate-800 hover:border-slate-700 backdrop-blur-md text-slate-300 hover:text-white shadow-xl active:scale-95 transition-all"
          aria-label="Pause Game"
        >
          <Pause className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

