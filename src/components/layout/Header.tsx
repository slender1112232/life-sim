import React, { useState } from 'react';
import { Play, Pause, FastForward, ArrowUpRight, ArrowDownRight, HelpCircle, X, TrendingUp, Landmark, Car, Home, AlertTriangle } from 'lucide-react';
import { useGame } from '../../contexts/GameContext';
import { formatFullDate } from '../../utils/formatters';
import { AnimatePresence, motion } from 'motion/react';

interface HeaderProps {
  onOpenWiki?: () => void;
}

const Header: React.FC<HeaderProps> = ({ onOpenWiki }) => {
  const { life, togglePause, dailyStats, setSpeedAndPause, netWorth } = useGame();
  const [showNetWorth, setShowNetWorth] = useState(false);

  const age = 15 + Math.floor(life.time / 360);
  const compactStats = [
    { label: 'Năng lượng', value: life.energy ?? 100, color: 'bg-primary-500', text: 'text-primary-400' },
    { label: 'Sức khỏe', value: life.health ?? 100, color: 'bg-red-500', text: 'text-red-400' },
    { label: 'Căng thẳng', value: life.stress ?? 10, color: 'bg-violet-500', text: 'text-violet-400' },
  ];

  // Compute net worth breakdown
  const assetsValue = life.assets.reduce((acc, a) => acc + (a.type === 'House' ? (a.marketValue || a.price) : a.price), 0);
  const stocksValue = Object.entries(life.stocksOwned || {}).reduce(
    (acc, [ticker, qty]) => acc + (qty as number) * (life.stockPrices[ticker] || 0),
    0
  );
  const vehicleValue = life.assets.filter(a => a.type === 'Vehicle_Car' || a.type === 'Vehicle_Motorbike').reduce((acc, a) => acc + a.price, 0);
  const propertyValue = life.assets.filter(a => a.type === 'House').reduce((acc, a) => acc + (a.marketValue || a.price), 0);
  const mortgageDebt = life.assets.filter(a => a.mortgage).reduce((acc, a) => acc + (a.mortgage?.principal || 0), 0);

  const isNegativeBalance = dailyStats.balance < 0;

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
          <div className="flex items-center gap-2 bg-zinc-900/40 border border-white/5 p-1 rounded-xl shadow-inner shadow-black/40">
            {/* Wiki Button */}
            {onOpenWiki && (
              <button
                onClick={onOpenWiki}
                className="flex items-center justify-center w-9 h-9 rounded-lg hover:bg-white/5 text-slate-400 hover:text-white transition-all touch-target"
                title="Hướng dẫn chơi"
              >
                <HelpCircle className="w-4.5 h-4.5" />
              </button>
            )}

            {/* Time Controls */}
            <div className="flex items-center bg-zinc-950 p-0.5 rounded-lg border border-white/5 select-none">
              {/* Pause Button */}
              <button
                onClick={() => setSpeedAndPause(life.gameSpeed || 1, true)}
                className={`flex items-center justify-center w-8 h-8 rounded-md transition-all touch-target ${
                  life.isPaused
                    ? 'bg-red-500/20 text-red-400 border border-red-500/30 shadow shadow-red-500/10'
                    : 'text-slate-500 hover:text-slate-300'
                }`}
                title="Tạm dừng"
              >
                <Pause className="w-3.5 h-3.5 fill-current" />
              </button>

              {/* Speed x1 Button */}
              <button
                onClick={() => setSpeedAndPause(1, false)}
                className={`flex items-center justify-center w-8 h-8 rounded-md transition-all touch-target ${
                  !life.isPaused && life.gameSpeed === 1
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 shadow shadow-emerald-500/10'
                    : 'text-slate-500 hover:text-slate-300'
                }`}
                title="Tốc độ x1"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
              </button>

              {/* Speed x2 Button */}
              <button
                onClick={() => setSpeedAndPause(2, false)}
                className={`flex items-center justify-center w-8 h-8 rounded-md transition-all touch-target ${
                  !life.isPaused && life.gameSpeed === 2
                    ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30 shadow shadow-amber-500/10'
                    : 'text-slate-500 hover:text-slate-300'
                }`}
                title="Tốc độ x2 (x2 Speed)"
              >
                <FastForward className="w-3.5 h-3.5 fill-current" />
              </button>
            </div>
          </div>
        </div>

        {/* Row 2: Financial Stats */}
        <div className="flex items-center justify-between mt-1">
          {/* Clickable money amount → opens Net Worth modal */}
          <button
            onClick={() => setShowNetWorth(true)}
            className="flex items-baseline gap-1 group cursor-pointer active:scale-[0.97] transition-transform"
            title="Xem phân rã Tài sản ròng"
          >
            <h1 className="text-lg sm:text-2xl font-display font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-white/80 tracking-tighter group-hover:from-primary-300 group-hover:to-primary-100 transition-all">
              {life.money.toLocaleString()}
            </h1>
            <span className="text-primary-500/60 font-black uppercase text-[9px] tracking-wider">VND</span>
          </button>
          
          <div className={`inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[10px] font-bold ${
            isNegativeBalance
              ? 'bg-red-500/10 text-red-400 border border-red-500/15 animate-pulse'
              : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/15'
          }`}>
            {isNegativeBalance ? <ArrowDownRight className="w-3 h-3" /> : <ArrowUpRight className="w-3 h-3" />}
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

      {/* Net Worth Breakdown Modal (Bottom Sheet) */}
      <AnimatePresence>
        {showNetWorth && (
          <>
            {/* Backdrop */}
            <motion.div
              key="nw-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowNetWorth(false)}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
            />
            {/* Sheet */}
            <motion.div
              key="nw-sheet"
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.97 }}
              transition={{ type: 'spring', damping: 28, stiffness: 320 }}
              className="fixed bottom-0 left-0 right-0 z-50 max-w-sm mx-auto"
            >
              <div className="bg-zinc-900/90 backdrop-blur-2xl border border-white/10 rounded-t-3xl shadow-2xl shadow-black/50 p-5 pb-safe">
                {/* Handle */}
                <div className="w-10 h-1 bg-white/15 rounded-full mx-auto mb-4" />

                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-sm font-black text-white uppercase tracking-wider">Tài sản ròng</h2>
                    <div className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 to-teal-300 font-mono mt-0.5">
                      {(netWorth || 0).toLocaleString()}đ
                    </div>
                  </div>
                  <button
                    onClick={() => setShowNetWorth(false)}
                    className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:bg-white/10 transition-all touch-target"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Breakdown rows */}
                <div className="space-y-2">
                  {/* Cash */}
                  <div className="flex items-center justify-between px-3 py-2.5 bg-white/[0.03] border border-white/5 rounded-xl">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                        <span className="text-base">💵</span>
                      </div>
                      <span className="text-xs font-bold text-slate-300">Tiền mặt</span>
                    </div>
                    <span className="text-xs font-black text-white font-mono">{life.money.toLocaleString()}đ</span>
                  </div>

                  {/* Savings */}
                  {(life.savingsBalance || 0) > 0 && (
                    <div className="flex items-center justify-between px-3 py-2.5 bg-white/[0.03] border border-white/5 rounded-xl">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center">
                          <Landmark className="w-4 h-4 text-blue-400" />
                        </div>
                        <span className="text-xs font-bold text-slate-300">Tiết kiệm</span>
                      </div>
                      <span className="text-xs font-black text-blue-300 font-mono">+{(life.savingsBalance || 0).toLocaleString()}đ</span>
                    </div>
                  )}

                  {/* Stocks */}
                  {stocksValue > 0 && (
                    <div className="flex items-center justify-between px-3 py-2.5 bg-white/[0.03] border border-white/5 rounded-xl">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-violet-500/10 flex items-center justify-center">
                          <TrendingUp className="w-4 h-4 text-violet-400" />
                        </div>
                        <span className="text-xs font-bold text-slate-300">Cổ phiếu</span>
                      </div>
                      <span className="text-xs font-black text-violet-300 font-mono">+{stocksValue.toLocaleString()}đ</span>
                    </div>
                  )}

                  {/* Vehicles */}
                  {vehicleValue > 0 && (
                    <div className="flex items-center justify-between px-3 py-2.5 bg-white/[0.03] border border-white/5 rounded-xl">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center">
                          <Car className="w-4 h-4 text-amber-400" />
                        </div>
                        <span className="text-xs font-bold text-slate-300">Xe cộ</span>
                      </div>
                      <span className="text-xs font-black text-amber-300 font-mono">+{vehicleValue.toLocaleString()}đ</span>
                    </div>
                  )}

                  {/* Real Estate */}
                  {propertyValue > 0 && (
                    <div className="flex items-center justify-between px-3 py-2.5 bg-white/[0.03] border border-white/5 rounded-xl">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-orange-500/10 flex items-center justify-center">
                          <Home className="w-4 h-4 text-orange-400" />
                        </div>
                        <span className="text-xs font-bold text-slate-300">Bất động sản</span>
                      </div>
                      <span className="text-xs font-black text-orange-300 font-mono">+{propertyValue.toLocaleString()}đ</span>
                    </div>
                  )}

                  {/* Mortgage debt */}
                  {mortgageDebt > 0 && (
                    <div className="flex items-center justify-between px-3 py-2.5 bg-red-500/[0.05] border border-red-500/10 rounded-xl">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-red-500/10 flex items-center justify-center">
                          <AlertTriangle className="w-4 h-4 text-red-400" />
                        </div>
                        <span className="text-xs font-bold text-slate-300">Nợ vay mua nhà</span>
                      </div>
                      <span className="text-xs font-black text-red-400 font-mono">-{mortgageDebt.toLocaleString()}đ</span>
                    </div>
                  )}

                  {/* Tuition debt */}
                  {(life.tuitionDebt || 0) > 0 && (
                    <div className="flex items-center justify-between px-3 py-2.5 bg-red-500/[0.05] border border-red-500/10 rounded-xl">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-red-500/10 flex items-center justify-center">
                          <AlertTriangle className="w-4 h-4 text-red-400" />
                        </div>
                        <span className="text-xs font-bold text-slate-300">Nợ học phí</span>
                      </div>
                      <span className="text-xs font-black text-red-400 font-mono">-{(life.tuitionDebt || 0).toLocaleString()}đ</span>
                    </div>
                  )}
                </div>

                <p className="text-[9px] text-slate-600 font-bold text-center mt-3 uppercase tracking-wider">
                  Nhấn ra ngoài để đóng
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Header;
