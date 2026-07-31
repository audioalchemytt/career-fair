import React from 'react';
import { InputState } from '../types/game';
import { ArrowLeft, ArrowRight, ArrowUp, ArrowDown, Zap, ShieldAlert } from 'lucide-react';

interface TouchControlsProps {
  onInputStart: (key: keyof InputState) => void;
  onInputEnd: (key: keyof InputState) => void;
}

export const TouchControls: React.FC<TouchControlsProps> = ({ onInputStart, onInputEnd }) => {
  return (
    <div className="absolute inset-x-0 bottom-4 px-4 sm:px-8 flex justify-between items-end pointer-events-none select-none z-30 font-sans">
      {/* 4-Way Top-Down D-Pad */}
      <div className="relative w-36 h-36 sm:w-44 sm:h-44 pointer-events-auto bg-[#0f172a]/90 border border-slate-800 rounded-full backdrop-blur-md p-2 shadow-2xl shadow-slate-950/80 flex items-center justify-center">
        {/* Up */}
        <button
          id="btn-up"
          onTouchStart={() => onInputStart('up')}
          onTouchEnd={() => onInputEnd('up')}
          onMouseDown={() => onInputStart('up')}
          onMouseUp={() => onInputEnd('up')}
          onMouseLeave={() => onInputEnd('up')}
          className="absolute top-1 w-11 h-11 sm:w-14 sm:h-14 rounded-lg bg-slate-900/90 border border-slate-700/80 active:bg-emerald-500/30 active:border-emerald-400 flex items-center justify-center text-slate-200 active:text-emerald-400 transition-all shadow-md"
          aria-label="Move Up"
        >
          <ArrowUp className="w-6 h-6" />
        </button>

        {/* Down */}
        <button
          id="btn-down"
          onTouchStart={() => onInputStart('down')}
          onTouchEnd={() => onInputEnd('down')}
          onMouseDown={() => onInputStart('down')}
          onMouseUp={() => onInputEnd('down')}
          onMouseLeave={() => onInputEnd('down')}
          className="absolute bottom-1 w-11 h-11 sm:w-14 sm:h-14 rounded-lg bg-slate-900/90 border border-slate-700/80 active:bg-emerald-500/30 active:border-emerald-400 flex items-center justify-center text-slate-200 active:text-emerald-400 transition-all shadow-md"
          aria-label="Move Down"
        >
          <ArrowDown className="w-6 h-6" />
        </button>

        {/* Left */}
        <button
          id="btn-left"
          onTouchStart={() => onInputStart('left')}
          onTouchEnd={() => onInputEnd('left')}
          onMouseDown={() => onInputStart('left')}
          onMouseUp={() => onInputEnd('left')}
          onMouseLeave={() => onInputEnd('left')}
          className="absolute left-1 w-11 h-11 sm:w-14 sm:h-14 rounded-lg bg-slate-900/90 border border-slate-700/80 active:bg-emerald-500/30 active:border-emerald-400 flex items-center justify-center text-slate-200 active:text-emerald-400 transition-all shadow-md"
          aria-label="Move Left"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>

        {/* Right */}
        <button
          id="btn-right"
          onTouchStart={() => onInputStart('right')}
          onTouchEnd={() => onInputEnd('right')}
          onMouseDown={() => onInputStart('right')}
          onMouseUp={() => onInputEnd('right')}
          onMouseLeave={() => onInputEnd('right')}
          className="absolute right-1 w-11 h-11 sm:w-14 sm:h-14 rounded-lg bg-slate-900/90 border border-slate-700/80 active:bg-emerald-500/30 active:border-emerald-400 flex items-center justify-center text-slate-200 active:text-emerald-400 transition-all shadow-md"
          aria-label="Move Right"
        >
          <ArrowRight className="w-6 h-6" />
        </button>

        {/* Center D-Pad Accent */}
        <div className="w-7 h-7 rounded-full bg-slate-800 border border-slate-700" />
      </div>

      {/* Action Buttons: Sword Attack & Dash */}
      <div className="flex gap-3 pointer-events-auto items-end">
        {/* Dash */}
        <button
          id="btn-dash"
          onTouchStart={() => onInputStart('dash')}
          onTouchEnd={() => onInputEnd('dash')}
          onMouseDown={() => onInputStart('dash')}
          onMouseUp={() => onInputEnd('dash')}
          onMouseLeave={() => onInputEnd('dash')}
          className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#0f172a]/90 border border-fuchsia-500/40 hover:border-fuchsia-500/70 backdrop-blur-md flex flex-col items-center justify-center text-fuchsia-400 shadow-xl active:scale-95 active:bg-fuchsia-500/20 transition-all"
          aria-label="Pounce Dash"
        >
          <Zap className="w-6 h-6 fill-fuchsia-400/20" />
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-fuchsia-300">Dash</span>
        </button>

        {/* Sword Attack / Slash */}
        <button
          id="btn-attack"
          onTouchStart={() => onInputStart('attack')}
          onTouchEnd={() => onInputEnd('attack')}
          onMouseDown={() => onInputStart('attack')}
          onMouseUp={() => onInputEnd('attack')}
          onMouseLeave={() => onInputEnd('attack')}
          className="w-18 h-18 sm:w-22 sm:h-22 rounded-2xl bg-emerald-950/90 border-2 border-emerald-400 backdrop-blur-md flex flex-col items-center justify-center text-emerald-300 shadow-2xl shadow-emerald-950/90 active:scale-95 active:bg-emerald-600/40 transition-all"
          aria-label="Sword Attack"
        >
          <span className="text-2xl sm:text-3xl">⚔️</span>
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-300 mt-0.5">Slash</span>
        </button>
      </div>
    </div>
  );
};

