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
        className="fixed inset-0 z-[150] bg-black/95 backdrop-blur-3xl flex flex-col items-center justify-center p-6"
      >
        <motion.div 
          initial={{ scale: 0.5, rotate: -10, opacity: 0 }}
          animate={{ scale: 1, rotate: 0, opacity: 1 }}
          className="bg-zinc-900/40 backdrop-blur-3xl border border-red-500/30 p-10 sm:p-16 rounded-[48px] max-w-lg w-full text-center relative overflow-hidden shadow-[0_0_100px_rgba(239,68,68,0.2)]"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1/2 bg-red-500/10 blur-[100px] pointer-events-none" />
          
          <div className="text-red-500 mb-8 flex justify-center">
            <div className="w-24 h-24 rounded-[32px] bg-red-500/10 flex items-center justify-center border border-red-500/20 shadow-inner group">
              <TrendingUp className="w-12 h-12 rotate-180 group-hover:scale-110 transition-transform" />
            </div>
          </div>
          
          <h1 className="text-5xl sm:text-7xl font-black text-white mb-2 tracking-tighter uppercase font-display">PHÁ SẢN</h1>
          <p className="text-red-400 font-black uppercase tracking-[0.4em] text-[10px] mb-8">Game Over</p>
          
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-12 font-medium">
            Bạn đã nợ quá <span className="text-white font-black">5,000,000 VND</span>. <br/>
            Xã hội đen đã xiết nợ và bạn không còn cơ hội làm lại trong cuộc đời này nữa.
          </p>
          
          <button
            onClick={() => window.location.reload()}
            className="w-full py-5 bg-red-500 text-white font-black uppercase tracking-[0.2em] rounded-2xl shadow-2xl shadow-red-500/20 hover:scale-[1.02] active:scale-95 transition-all"
          >
            Đầu thai lại (Restart)
          </button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default GameOverModal;
