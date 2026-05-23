import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TrendingUp } from 'lucide-react';
import { useGame } from '../../contexts/GameContext';

const GameOverModal: React.FC = () => {
  const { life } = useGame();

  if (!life.isGameOver) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[150] bg-black/95 flex flex-col items-center justify-center p-4 sm:p-6"
      >
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="border border-red-500/30 p-6 sm:p-16 rounded-3xl sm:rounded-[48px] max-w-md sm:max-w-lg w-[calc(100%-16px)] sm:w-full text-center relative overflow-hidden shadow-2xl bg-zinc-950/40"
        >
          {/* Background Photo */}
          <div className="absolute inset-0 z-0 pointer-events-none">
            <img
              src="https://images.unsplash.com/photo-1428908728789-d2de25dbd4e2?auto=format&fit=crop&w=1000&q=92"
              alt=""
              className="w-full h-full object-cover opacity-40"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/75 to-zinc-950/20" />
          </div>

          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1/2 bg-red-500/10 blur-[100px] pointer-events-none z-0" />
          
          <div className="text-red-500 mb-6 sm:mb-8 flex justify-center relative z-10">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl sm:rounded-[32px] bg-red-500/10 flex items-center justify-center border border-red-500/20 shadow-inner group">
              <TrendingUp className="w-10 h-10 sm:w-12 sm:h-12 rotate-180 group-hover:scale-110 transition-transform" />
            </div>
          </div>
          
          <h1 className="text-4xl sm:text-6xl font-black text-white mb-2 tracking-tighter uppercase font-display relative z-10 text-shadow-premium">PHÁ SẢN</h1>
          <p className="text-red-400 font-black uppercase tracking-[0.4em] text-[11px] sm:text-xs mb-6 sm:mb-8 relative z-10 text-shadow-subtle">Game Over</p>
          
          <p className="text-slate-200 text-sm sm:text-base leading-relaxed mb-8 sm:mb-12 font-medium relative z-10 text-shadow-premium">
            Bạn đã nợ quá <span className="text-white font-black text-shadow-premium">5,000,000 VND</span>. <br/>
            Xã hội đen đã xiết nợ và bạn không còn cơ hội làm lại trong cuộc đời này nữa.
          </p>
          
          <button
            onClick={() => window.location.reload()}
            className="w-full py-4 sm:py-5 bg-red-500 text-white font-black uppercase tracking-[0.2em] rounded-2xl shadow-xl hover:scale-[1.02] active:scale-95 transition-all touch-target text-xs sm:text-sm relative z-10"
          >
            Đầu thai lại (Restart)
          </button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default GameOverModal;
