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
        className="fixed inset-0 z-[110] bg-black/95 backdrop-blur-2xl flex flex-col items-center justify-center p-6 overflow-y-auto"
      >
        <motion.div 
          initial={{ scale: 0.9, y: 50 }}
          animate={{ scale: 1, y: 0 }}
          className="bg-zinc-900 border border-white/10 p-8 sm:p-12 rounded-[48px] max-w-2xl w-full text-center relative overflow-hidden"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1/2 bg-emerald-500/10 blur-[100px] pointer-events-none" />
          
          <div className="text-emerald-500 mb-8 flex justify-center">
            <div className="w-24 h-24 rounded-full bg-emerald-500/20 flex items-center justify-center">
              <Award className="w-12 h-12" />
            </div>
          </div>
          
          <h1 className="text-4xl sm:text-6xl font-black text-white mb-2 tracking-tighter uppercase">Hạnh phúc viên mãn</h1>
          <p className="text-emerald-400 font-bold uppercase tracking-[0.2em] mb-10">Chúc mừng bạn đã về hưu!</p>
          
          <div className="grid grid-cols-2 gap-4 mb-10">
            <div className="bg-white/5 p-6 rounded-3xl border border-white/5">
              <div className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-1">Tài sản tích lũy</div>
              <div className="text-2xl font-black text-white font-mono">{life.money.toLocaleString()}đ</div>
            </div>
            <div className="bg-white/5 p-6 rounded-3xl border border-white/5">
              <div className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-1">Tuổi thọ</div>
              <div className="text-2xl font-black text-white font-mono">60 Tuổi</div>
            </div>
            <div className="bg-white/5 p-6 rounded-3xl border border-white/5 col-span-2">
              <div className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-1">Sự nghiệp cao nhất</div>
              <div className="text-xl font-black text-emerald-400">{life.currentJob?.name || 'Thất nghiệp'}</div>
            </div>
          </div>
          
          <div className="space-y-3 mb-10">
            <p className="text-slate-400 text-sm leading-relaxed italic">
              "{life.money > 10000000000 ? 'Bạn là một huyền thoại! Một cuộc đời giàu sang và quyền lực.' : 
                life.money > 1000000000 ? 'Bạn đã có một cuộc đời sung túc và đáng ngưỡng mộ.' : 
                life.money > 100000000 ? 'Một cuộc đời ổn định và bình yên.' : 'Dù còn nhiều khó khăn, bạn đã sống trọn vẹn cuộc đời mình.'}"
            </p>
          </div>

          <button
            onClick={() => window.location.reload()}
            className="w-full py-5 bg-emerald-500 hover:bg-emerald-400 text-white font-black uppercase tracking-widest rounded-2xl shadow-xl shadow-emerald-500/20 transition-all active:scale-95"
          >
            Sống một cuộc đời khác (Restart)
          </button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default RetirementModal;
