import React from 'react';
import { Play, Pause, ArrowUpRight, ArrowDownRight, HelpCircle } from 'lucide-react';
import { useGame } from '../../contexts/GameContext';
import { formatFullDate } from '../../utils/formatters';

interface HeaderProps {
  onOpenWiki?: () => void;
}

const Header: React.FC<HeaderProps> = ({ onOpenWiki }) => {
  const { life, togglePause, dailyStats } = useGame();

  const age = 15 + Math.floor(life.time / 360);
  const compactStats = [
    { label: 'EN', value: life.energy ?? 100, color: 'bg-primary-500', text: 'text-primary-400' },
    { label: 'HP', value: life.health ?? 100, color: 'bg-red-500', text: 'text-red-400' },
    { label: 'ST', value: life.stress ?? 10, color: 'bg-violet-500', text: 'text-violet-400' },
  ];

  return (
    <div className="flex-shrink-0 bg-[#050505]/80 border-b border-white/5 pb-2 z-20 sticky top-0 pt-safe">
      <header className="px-3 pt-3 pb-1 sm:px-6 sm:pt-4 sm:pb-2">
        {/* Row 1: Player Info & Controls */}
        <div className="flex justify-between items-center mb-2">
          {/* Player profile */}
          <div className="flex items-center gap-2">
            <div className="bg-primary-500/10 p-1 rounded-lg border border-primary-500/20">
              <div className="w-1.5 h-1.5 rounded-full bg-primary-500 animate-pulse" />
            </div>
            <div>
              <div className="text-xs font-black text-white tracking-tight leading-tight">
                {life.playerName || 'Vô danh'}
              </div>
              <div className="text-[11px] text-slate-300 font-medium">
                Tuổi {age} • {formatFullDate(life.time)}
              </div>
            </div>
          </div>

          {/* Right side: Control buttons */}
          <div className="flex items-center gap-2">
            {/* Wiki Button */}
            {onOpenWiki && (
              <button
                onClick={onOpenWiki}
                className="flex items-center justify-center w-11 h-11 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-white transition-all touch-target"
                title="Hướng dẫn chơi"
              >
                <HelpCircle className="w-5 h-5" />
              </button>
            )}

            {/* Play/Pause Button */}
            <button 
              onClick={togglePause}
              className={`flex items-center justify-center w-11 h-11 rounded-xl border transition-all touch-target ${
                life.isPaused 
                ? 'bg-primary-500 text-white border-primary-500 shadow-md shadow-primary-500/20' 
                : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10 hover:border-white/20'
              }`}
            >
              {life.isPaused ? <Play className="w-4 h-4 fill-current" /> : <Pause className="w-4 h-4 fill-current" />}
            </button>
          </div>
        </div>

        {/* Row 2: Financial Stats */}
        <div className="flex items-center justify-between mt-1">
          <div className="flex items-baseline gap-1">
            <h1 className="text-lg sm:text-2xl font-display font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-white/80 tracking-tighter">
              {life.money.toLocaleString()}
            </h1>
            <span className="text-primary-500/60 font-black uppercase text-[9px] tracking-wider">VND</span>
          </div>
          
          <div className={`inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[10px] font-bold ${
            dailyStats.balance >= 0 
              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/15' 
              : 'bg-red-500/10 text-red-400 border border-red-500/15'
          }`}>
            {dailyStats.balance >= 0 ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
            <span>{dailyStats.balance >= 0 ? '+' : ''}{dailyStats.balance.toLocaleString()}/ngày</span>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-1.5 mt-2">
          {compactStats.map((stat) => (
            <div key={stat.label} className="min-w-0">
              <div className="flex items-center justify-between text-[8px] font-black uppercase tracking-wider mb-0.5">
                <span className="text-slate-500">{stat.label}</span>
                <span className={stat.text}>{Math.round(stat.value)}</span>
              </div>
              <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${stat.color}`}
                  style={{ width: `${Math.min(100, Math.max(0, stat.value))}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </header>
    </div>
  );
};

export default Header;
