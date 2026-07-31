import React from 'react';
import { Play, RotateCcw, Volume2, VolumeX, Map, Keyboard, X } from 'lucide-react';

interface GamePauseModalProps {
  onResume: () => void;
  onRestart: () => void;
  onOpenLevelSelect: () => void;
  isMuted: boolean;
  onToggleMute: () => void;
}

export const GamePauseModal: React.FC<GamePauseModalProps> = ({
  onResume,
  onRestart,
  onOpenLevelSelect,
  isMuted,
  onToggleMute
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#020617]/80 backdrop-blur-md animate-fadeIn font-sans text-slate-200">
      <div className="relative w-full max-w-md bg-[#0f172a] border border-slate-800 rounded-2xl shadow-2xl shadow-slate-950/80 p-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-emerald-400">System</span>
            <h2 className="text-xl font-bold text-white tracking-tight">Game Paused</h2>
          </div>
          <button
            onClick={onResume}
            className="p-2 rounded-xl bg-[#020617] border border-slate-800 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2.5 mb-6">
          <button
            onClick={onResume}
            className="w-full py-3 px-4 rounded-xl bg-white hover:bg-slate-200 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-all"
          >
            <Play className="w-4 h-4 fill-slate-950" />
            Resume Game
          </button>

          <button
            onClick={onRestart}
            className="w-full py-3 px-4 rounded-xl bg-[#020617] hover:bg-slate-800 border border-slate-800 text-slate-200 font-medium text-xs flex items-center justify-center gap-2 active:scale-95 transition-all"
          >
            <RotateCcw className="w-4 h-4" />
            Restart Current Realm
          </button>

          <button
            onClick={onOpenLevelSelect}
            className="w-full py-3 px-4 rounded-xl bg-[#020617] hover:bg-slate-800 border border-slate-800 text-slate-200 font-medium text-xs flex items-center justify-center gap-2 active:scale-95 transition-all"
          >
            <Map className="w-4 h-4" />
            Select Forest Realm
          </button>

          <button
            onClick={onToggleMute}
            className="w-full py-3 px-4 rounded-xl bg-[#020617] hover:bg-slate-800 border border-slate-800 text-slate-200 font-medium text-xs flex items-center justify-center gap-2 active:scale-95 transition-all"
          >
            {isMuted ? (
              <>
                <VolumeX className="w-4 h-4 text-rose-400" />
                Unmute Sound
              </>
            ) : (
              <>
                <Volume2 className="w-4 h-4 text-emerald-400" />
                Mute Audio
              </>
            )}
          </button>
        </div>

        {/* Controls Guide */}
        <div className="p-4 rounded-xl bg-[#020617] border border-slate-800 text-xs space-y-2">
          <div className="flex items-center gap-2 font-mono font-bold text-emerald-400 mb-1 text-[11px] uppercase tracking-wider">
            <Keyboard className="w-3.5 h-3.5" />
            Keyboard Cheat-Sheet
          </div>
          <div className="grid grid-cols-2 gap-2 text-slate-400 font-mono text-[11px]">
            <div><span className="font-bold text-white">A / D / &larr; &rarr;</span>: Move</div>
            <div><span className="font-bold text-white">W / Space</span>: Jump</div>
            <div><span className="font-bold text-white">Shift / J</span>: Pounce</div>
            <div><span className="font-bold text-white">Touch UI</span>: Mobile</div>
          </div>
        </div>
      </div>
    </div>
  );
};
