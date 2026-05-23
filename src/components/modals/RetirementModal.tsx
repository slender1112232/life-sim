import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award } from 'lucide-react';
import { useGame } from '../../contexts/GameContext';

const RetirementModal: React.FC = () => {
  const { life } = useGame();

  if (!life.isRetired) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="fixed inset-0 z-[110] bg-black/95 flex flex-col items-center justify-center p-4 sm:p-6 overflow-y-auto no-scrollbar"
      >
        <motion.div 
          initial={{ scale: 0.9, y: 50 }}
          animate={{ scale: 1, y: 0 }}
          className="border border-emerald-500/30 p-5 sm:p-14 rounded-3xl sm:rounded-[48px] max-w-2xl w-[calc(100%-16px)] sm:w-full text-center relative overflow-hidden shadow-2xl bg-zinc-950/40"
        >
          {/* Background Photo */}
          <div className="absolute inset-0 z-0 pointer-events-none">
            <img
              src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=92"
              alt=""
              className="w-full h-full object-cover opacity-40"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/75 to-zinc-950/20" />
          </div>

          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1/2 bg-emerald-500/5 blur-[100px] pointer-events-none z-0" />
          
          <div className="text-emerald-500 mb-6 sm:mb-8 flex justify-center relative z-10">
            <div className="w-16 h-16 sm:w-24 sm:h-24 rounded-2xl sm:rounded-[32px] bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20 shadow-inner">
              <Award className="w-8 h-8 sm:w-12 sm:h-12" />
            </div>
          </div>
          
          <h1 className="text-2xl sm:text-5xl font-display font-black text-white mb-2 tracking-tight uppercase relative z-10 text-shadow-premium">Hạnh phúc viên mãn</h1>
          <p className="text-emerald-400 font-black uppercase tracking-[0.3em] text-[11px] sm:text-xs mb-6 sm:mb-10 relative z-10 text-shadow-subtle">Chúc mừng bạn đã về hưu!</p>
          
          <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-6 sm:mb-10 relative z-10">
            <div className="bg-white/5 p-4 sm:p-6 rounded-2xl sm:rounded-3xl border border-white/5">
              <div className="text-slate-500 text-[11px] sm:text-xs font-black uppercase tracking-widest mb-1">Tài sản tích lũy</div>
              <div className="text-base sm:text-2xl font-black text-white font-mono">{life.money.toLocaleString()}đ</div>
            </div>
            <div className="bg-white/5 p-4 sm:p-6 rounded-2xl sm:rounded-3xl border border-white/5">
              <div className="text-slate-500 text-[11px] sm:text-xs font-black uppercase tracking-widest mb-1">Tuổi thọ</div>
              <div className="text-base sm:text-2xl font-black text-white font-mono">60 Tuổi</div>
            </div>
            <div className="bg-white/5 p-4 sm:p-6 rounded-2xl sm:rounded-3xl border border-white/5 col-span-2">
              <div className="text-slate-500 text-[11px] sm:text-xs font-black uppercase tracking-widest mb-1">Sự nghiệp cao nhất</div>
              <div className="text-sm sm:text-xl font-black text-emerald-400 font-display uppercase tracking-tight">{life.currentJob?.name || 'Thất nghiệp'}</div>
            </div>
          </div>
          
          <div className="space-y-3 mb-8 sm:mb-12 px-2 relative z-10">
            <p className="text-slate-300 text-xs sm:text-base leading-relaxed italic font-medium">
              "{life.money > 10000000000 ? 'Bạn là một huyền thoại! Một cuộc đời giàu sang và quyền lực.' : 
                life.money > 1000000000 ? 'Bạn đã có một cuộc đời sung túc và đáng ngưỡng mộ.' : 
                life.money > 100000000 ? 'Một cuộc đời ổn định và bình yên.' : 'Dù còn nhiều khó khăn, bạn đã sống trọn vẹn cuộc đời mình.'}"
            </p>
          </div>

          <button
            onClick={() => window.location.reload()}
            className="w-full py-4 bg-emerald-500 text-white font-black uppercase tracking-[0.2em] rounded-2xl shadow-xl hover:scale-[1.02] active:scale-95 transition-all touch-target text-xs sm:text-sm relative z-10"
          >
            Sống một cuộc đời khác
          </button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default RetirementModal;
