import React from 'react';
import { PlayerState, LevelDefinition } from '../types/game';
import { Sparkles, Heart, Pause, BookOpen, Volume2, VolumeX, Map, Coins, ArrowUpCircle } from 'lucide-react';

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
  onOpenUpgrades: () => void;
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
  onOpenLevelSelect,
  onOpenUpgrades
}) => {
  return (
    <div className="absolute inset-x-0 top-0 p-4 sm:p-6 flex justify-between items-start pointer-events-none select-none z-30 font-sans">
      {/* Left Column: Player Hearts & Rupees */}
      <div className="flex flex-col gap-2.5 pointer-events-auto">
        {/* Cat Badge, Hearts & Rupees */}
        <div className="flex items-center gap-3 bg-[#c29b62] border-4 border-[#6e3c15] px-4 py-2.5 rounded shadow-lg shadow-black/50">
          <div className="w-8 h-8 bg-[#f4d799] border-2 border-[#8b5a2b] flex items-center justify-center text-lg shrink-0 rounded-sm">
            🐱
          </div>
          {/* Heart Container */}
          <div className="flex gap-1.5">
            {Array.from({ length: player.maxHearts }).map((_, i) => (
              <Heart
                key={i}
                className={`w-5 h-5 transition-colors ${
                  i < player.hearts
                    ? 'text-[#ff3b30] fill-[#ff3b30] drop-shadow-[0_2px_2px_rgba(0,0,0,0.5)]'
                    : 'text-[#8b5a2b] fill-[#6e3c15]'
                }`}
              />
            ))}
          </div>

          <div className="h-6 w-1 bg-[#8b5a2b] mx-1 border-r border-[#f4d799]/30" />

          {/* Rupees */}
          <div className="flex items-center gap-1.5 text-xs font-mono text-[#fff9e6] font-bold drop-shadow-md">
            <Coins className="w-4 h-4 text-[#ffd700] fill-[#ffd700]" />
            <span className="text-white text-sm" style={{ textShadow: '1px 1px 0 #000' }}>{player.rupees}</span>
          </div>

          <div className="h-6 w-1 bg-[#8b5a2b] mx-1 border-r border-[#f4d799]/30" />

          <div className="text-xs font-mono text-[#fff9e6] font-semibold tracking-wide" style={{ textShadow: '1px 1px 0 #000' }}>
            XP <span className="text-white font-bold ml-0.5">{player.xp}</span>
          </div>
        </div>

        {/* Level Name & Gem Counter */}
        <div className="flex items-center gap-3 bg-[#c29b62] border-4 border-[#6e3c15] px-4 py-2 rounded shadow-lg shadow-black/50 text-xs">
          <div className="flex flex-col" style={{ textShadow: '1px 1px 0 rgba(0,0,0,0.8)' }}>
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#f4d799] font-bold">Realm</span>
            <span className="font-semibold text-white">{level.title}</span>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 bg-[#8b5a2b] border-2 border-[#6e3c15] text-[#f4d799] font-mono font-bold text-xs ml-auto rounded-sm">
            <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
            <span style={{ textShadow: '1px 1px 0 #000' }}>{collectedCount}/{totalGemsInLevel}</span>
          </div>
        </div>
      </div>

      {/* Right Column: Menu Control Buttons */}
      <div className="flex gap-2 pointer-events-auto">
        {/* Upgrades */}
        <button
          onClick={onOpenUpgrades}
          className="px-3.5 py-2.5 rounded bg-[#c29b62] border-4 border-[#6e3c15] hover:bg-[#d6af75] active:bg-[#a67c48] text-white shadow-lg active:scale-95 transition-all flex items-center gap-2 text-xs font-bold"
          aria-label="Open Upgrades"
          style={{ textShadow: '1px 1px 0 #000' }}
        >
          <ArrowUpCircle className="w-4 h-4 text-[#fff9e6]" />
          <span className="hidden sm:inline font-mono tracking-wide">Upgrades</span>
        </button>

        {/* Career Journal Codex */}
        <button
          onClick={onOpenCodex}
          className="px-3.5 py-2.5 rounded bg-[#c29b62] border-4 border-[#6e3c15] hover:bg-[#d6af75] active:bg-[#a67c48] text-white shadow-lg active:scale-95 transition-all flex items-center gap-2 text-xs font-bold"
          aria-label="Open Career Journal"
          style={{ textShadow: '1px 1px 0 #000' }}
        >
          <BookOpen className="w-4 h-4 text-[#fff9e6]" />
          <span className="hidden sm:inline font-mono tracking-wide">Codex</span>
        </button>

        {/* Level Select */}
        <button
          onClick={onOpenLevelSelect}
          className="p-2.5 rounded bg-[#c29b62] border-4 border-[#6e3c15] hover:bg-[#d6af75] active:bg-[#a67c48] text-white shadow-lg active:scale-95 transition-all"
          aria-label="Select Level"
        >
          <Map className="w-4 h-4" />
        </button>

        {/* Mute Toggle */}
        <button
          onClick={onToggleMute}
          className="p-2.5 rounded bg-[#c29b62] border-4 border-[#6e3c15] hover:bg-[#d6af75] active:bg-[#a67c48] text-white shadow-lg active:scale-95 transition-all"
          aria-label="Toggle Mute"
        >
          {isMuted ? <VolumeX className="w-4 h-4 text-red-300" /> : <Volume2 className="w-4 h-4 text-[#fff9e6]" />}
        </button>

        {/* Pause */}
        <button
          onClick={onPause}
          className="p-2.5 rounded bg-[#c29b62] border-4 border-[#6e3c15] hover:bg-[#d6af75] active:bg-[#a67c48] text-white shadow-lg active:scale-95 transition-all"
          aria-label="Pause Game"
        >
          <Pause className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

