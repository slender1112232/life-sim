import React from 'react';
import { Play, Pause, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { useGame } from '../../contexts/GameContext';
import { formatFullDate } from '../../utils/formatters';

const Header: React.FC = () => {
  const { life, togglePause, dailyStats } = useGame();

  return (
    <div className="flex-shrink-0 bg-black/20 backdrop-blur-2xl border-b border-white/5 pb-1 z-20 sticky top-0">
      <header className="px-4 py-2 sm:px-6 sm:py-4">
        <div className="flex justify-between items-start mb-1">
          <div>
            <div className="flex items-center gap-2 sm:gap-3 mb-0.5">
              <div className="bg-primary-500/10 p-1.5 rounded-lg border border-primary-500/20">
                <div className="w-2 h-2 rounded-full bg-primary-500 animate-pulse shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
              </div>
              <div>
                <h2 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 leading-none">CÔNG DÂN HẠNH PHÚC</h2>
                <div className="text-sm font-black text-white tracking-tight">{life.playerName || 'Vô danh'}</div>
              </div>
            </div>
            <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-1">
              TUỔI {15 + Math.floor(life.time / 360)} • {formatFullDate(life.time)}
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right hidden xs:block">
              <div className="flex items-center justify-end gap-1.5">
                <span className="text-[10px] font-black text-white uppercase tracking-wider">TUỔI: {15 + Math.floor(life.time / 360)}</span>
                <div className="flex items-center gap-1">
                  <div className={`w-1 h-1 rounded-full ${life.isPaused ? 'bg-amber-500' : 'bg-emerald-500 animate-pulse'}`} />
                  <span className="text-[8px] font-bold text-slate-500 uppercase tracking-widest">{life.isPaused ? 'Tạm dừng' : 'Đang chạy'}</span>
                </div>
              </div>
              <div className="text-[8px] font-bold text-slate-500 uppercase tracking-widest mt-0.5">{formatFullDate(life.time)}</div>
            </div>
            <button 
              onClick={togglePause}
              className={`flex items-center justify-center w-9 h-9 rounded-xl border transition-all ${
                life.isPaused 
                ? 'bg-primary-500 text-white border-primary-500 shadow-[0_0_15px_rgba(59,130,246,0.4)]' 
                : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10 hover:border-white/20'
              }`}
            >
              {life.isPaused ? <Play className="w-4 h-4 fill-current" /> : <Pause className="w-4 h-4 fill-current" />}
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2 mt-1">
          <div className="relative inline-flex items-baseline gap-1">
            <h1 className="text-xl sm:text-3xl font-display font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-white/70 tracking-tighter drop-shadow-sm">
              {life.money.toLocaleString()}
            </h1>
            <span className="text-primary-500/60 font-black uppercase text-[8px] sm:text-[10px] tracking-wider">VND</span>
          </div>
          <div className={`inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider ${dailyStats.balance >= 0 ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'}`}>
            {dailyStats.balance >= 0 ? <ArrowUpRight className="w-2.5 h-2.5" /> : <ArrowDownRight className="w-2.5 h-2.5" />}
            {Math.abs(dailyStats.balance).toLocaleString()}/ngày
          </div>
        </div>
      </header>
    </div>
  );
};

export default Header;
