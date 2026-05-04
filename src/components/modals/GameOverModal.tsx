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
        className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center p-6"
      >
        <div className="text-red-500 mb-6">
          <TrendingUp className="w-24 h-24 rotate-180" />
        </div>
        <h1 className="text-5xl font-black text-white mb-4 tracking-tighter">PHÁ SẢN</h1>
        <p className="text-slate-400 text-center max-w-md mb-8">
          Bạn đã nợ quá 5,000,000 VND. Xã hội đen đã xiết nợ và bạn không còn cơ hội làm lại trong cuộc đời này nữa.
        </p>
        <button
          onClick={() => window.location.reload()}
          className="px-8 py-4 bg-red-500 text-white font-black uppercase tracking-widest rounded-2xl hover:bg-red-400 transition-all"
        >
          Đầu thai lại (Restart)
        </button>
      </motion.div>
    </AnimatePresence>
  );
};

export default GameOverModal;
