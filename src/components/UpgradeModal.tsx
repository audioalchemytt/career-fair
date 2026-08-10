import React from 'react';
import { PlayerState } from '../types/game';
import { Shield, Zap, Target, X, Heart } from 'lucide-react';

interface UpgradeModalProps {
  player: PlayerState;
  onUpgrade: (stat: 'speed' | 'attackRange' | 'dash' | 'health') => void;
  onClose: () => void;
}

export const UpgradeModal: React.FC<UpgradeModalProps> = ({ player, onUpgrade, onClose }) => {
  const getCost = (level: number) => level * 100;

  const upgrades = [
    {
      id: 'health',
      name: 'Max Hearts',
      icon: Heart,
      color: 'text-red-400',
      bgColor: 'bg-red-500/20',
      borderColor: 'border-red-500/50',
      level: player.maxHearts,
      cost: getCost(player.maxHearts),
      description: 'Increases your maximum health by 1 heart.'
    },
    {
      id: 'speed',
      name: 'Move Speed',
      icon: Zap,
      color: 'text-yellow-400',
      bgColor: 'bg-yellow-500/20',
      borderColor: 'border-yellow-500/50',
      level: player.speedLevel,
      cost: getCost(player.speedLevel),
      description: 'Increases your base movement speed.'
    },
    {
      id: 'attackRange',
      name: 'Attack Range',
      icon: Target,
      color: 'text-emerald-400',
      bgColor: 'bg-emerald-500/20',
      borderColor: 'border-emerald-500/50',
      level: player.attackRangeLevel,
      cost: getCost(player.attackRangeLevel),
      description: 'Increases the reach of your sword attacks.'
    },
    {
      id: 'dash',
      name: 'Dash Distance',
      icon: Shield,
      color: 'text-blue-400',
      bgColor: 'bg-blue-500/20',
      borderColor: 'border-blue-500/50',
      level: player.dashLevel,
      cost: getCost(player.dashLevel),
      description: 'Increases the distance and duration of your dash.'
    }
  ] as const;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#020617]/80 backdrop-blur-md animate-fadeIn">
      <div className="max-w-2xl w-full bg-[#0f172a] border border-slate-800 rounded-2xl shadow-2xl shadow-slate-950/90 overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/50">
          <div>
            <h2 className="text-xl font-bold text-white">Skill Upgrades</h2>
            <p className="text-xs text-slate-400">Spend Experience Points to grow stronger</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">Available XP</span>
              <span className="text-lg font-bold text-emerald-400">{player.xp} XP</span>
            </div>
            <button
              onClick={onClose}
              className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-4">
          {upgrades.map((up) => {
            const canAfford = player.xp >= up.cost;
            const Icon = up.icon;
            return (
              <div key={up.id} className={`flex flex-col sm:flex-row gap-4 items-start sm:items-center p-4 rounded-xl border bg-slate-900/50 transition-colors ${canAfford ? 'border-slate-700 hover:border-slate-600' : 'border-slate-800 opacity-75'}`}>
                <div className={`p-3 rounded-lg ${up.bgColor} ${up.borderColor} border shrink-0`}>
                  <Icon className={`w-6 h-6 ${up.color}`} />
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-bold text-white">{up.name}</h3>
                    <span className="text-xs font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                      Lvl {up.level}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">{up.description}</p>
                </div>

                <div className="w-full sm:w-auto mt-2 sm:mt-0 shrink-0">
                  <button
                    onClick={() => canAfford && onUpgrade(up.id)}
                    disabled={!canAfford}
                    className={`w-full sm:w-32 py-2 px-4 rounded-lg font-bold text-xs shadow-lg transition-all flex items-center justify-center gap-2 ${
                      canAfford 
                        ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 active:scale-95' 
                        : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                    }`}
                  >
                    Upgrade
                    <span className="font-mono bg-black/10 px-1.5 py-0.5 rounded">
                      {up.cost} XP
                    </span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
};
