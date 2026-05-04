import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Smile, AlertTriangle, Zap, Check, Play, Trophy } from 'lucide-react';
import { useGame } from '../../contexts/GameContext';

const EventModal: React.FC = () => {
  const { life, handleEventOption, closeEventResult } = useGame();

  return (
    <AnimatePresence>
      {life.activeEvent && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl"
        >
          <motion.div
            initial={{ scale: 0.95, y: 30, rotateX: 10 }}
            animate={{ scale: 1, y: 0, rotateX: 0 }}
            exit={{ scale: 0.95, y: 30, rotateX: 10 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="bg-[#0a0a0a] border border-white/10 w-full max-w-lg rounded-[32px] sm:rounded-[48px] overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.8)] relative max-h-[90dvh] overflow-y-auto no-scrollbar"
          >
            <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-full h-1/2 blur-[100px] opacity-20 pointer-events-none ${
              life.activeEvent.category === 'heartwarming' ? 'bg-rose-500' :
              life.activeEvent.category === 'humor' ? 'bg-indigo-500' :
              life.activeEvent.category === 'critical' ? 'bg-amber-500' :
              life.activeEvent.category === 'milestone' ? 'bg-yellow-500' :
              'bg-emerald-500'
            }`} />

            <div className={`p-6 sm:p-10 text-center relative overflow-hidden ${
              life.activeEvent.category === 'heartwarming' ? 'bg-gradient-to-br from-rose-600 to-orange-600' :
              life.activeEvent.category === 'humor' ? 'bg-gradient-to-br from-indigo-600 to-purple-600' :
              life.activeEvent.category === 'critical' ? 'bg-gradient-to-br from-amber-600 to-red-600' :
              life.activeEvent.category === 'milestone' ? 'bg-gradient-to-br from-amber-400 to-yellow-600' :
              'bg-gradient-to-br from-emerald-600 to-teal-600'
            }`}>
              <div className="absolute top-4 right-6 text-white/10 font-display font-black italic text-3xl sm:text-5xl select-none uppercase tracking-tighter">
                {life.activeEvent.category || 'EVENT'}
              </div>

              <div className="w-16 h-16 sm:w-24 sm:h-24 bg-white/20 rounded-2xl sm:rounded-[32px] flex items-center justify-center mx-auto mb-4 sm:mb-8 backdrop-blur-2xl border border-white/30 shadow-inner group">
                {life.activeEvent.category === 'heartwarming' ? (
                  <Heart className="w-8 h-8 sm:w-12 sm:h-12 text-white fill-white animate-pulse" />
                ) : life.activeEvent.category === 'humor' ? (
                  <Smile className="w-8 h-8 sm:w-12 sm:h-12 text-white" />
                ) : life.activeEvent.category === 'critical' ? (
                  <AlertTriangle className="w-8 h-8 sm:w-12 sm:h-12 text-white animate-bounce" />
                ) : life.activeEvent.category === 'milestone' ? (
                  <Trophy className="w-8 h-8 sm:w-12 sm:h-12 text-white animate-pulse" />
                ) : (
                  <Zap className="w-8 h-8 sm:w-12 sm:h-12 text-white fill-current" />
                )}
              </div>
              
              <h2 className="text-2xl sm:text-4xl font-display font-black text-white tracking-tight leading-[1.1] mb-2 drop-shadow-lg px-4">
                {life.activeEvent.name}
              </h2>
              <div className="h-1 w-12 sm:h-1.5 sm:w-16 bg-white/30 rounded-full mx-auto mt-2 sm:mt-4" />
            </div>
            
            <div className="p-6 sm:p-10 relative z-10">
              <p className="text-sm sm:text-xl text-slate-200 font-medium leading-relaxed text-center mb-6 sm:mb-10 tracking-tight">
                {life.activeEvent.description}
              </p>
              
              <div className="grid gap-3 sm:gap-4">
                {life.activeEvent.options?.map((option, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleEventOption(option)}
                    className={`w-full p-4 sm:p-6 rounded-2xl sm:rounded-[28px] bg-white/[0.03] border border-white/5 hover:bg-white/[0.08] hover:border-white/20 transition-all text-left group flex items-center justify-between gap-4 active:scale-[0.98] ${
                      life.activeEvent?.category === 'heartwarming' ? 'hover:shadow-[0_0_20px_rgba(244,63,94,0.1)]' :
                      life.activeEvent?.category === 'humor' ? 'hover:shadow-[0_0_20px_rgba(99,102,241,0.1)]' :
                      'hover:shadow-[0_0_20px_rgba(16,185,129,0.1)]'
                    }`}
                  >
                    <span className="text-xs sm:text-base font-bold text-slate-100 group-hover:text-white transition-colors flex-1">
                      {option.text}
                    </span>
                    <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl flex items-center justify-center transition-all shadow-lg ${
                      life.activeEvent?.category === 'heartwarming' ? 'bg-rose-500/20 text-rose-400 group-hover:bg-rose-500 group-hover:text-white' :
                      life.activeEvent?.category === 'humor' ? 'bg-indigo-500/20 text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white' :
                      'bg-emerald-500/20 text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white'
                    }`}>
                      <Play className="w-3 h-3 sm:w-4 sm:h-4 fill-current translate-x-0.5" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}

      {life.eventResult && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[101] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            className="bg-zinc-900/60 backdrop-blur-3xl border border-white/10 w-full max-w-sm rounded-[32px] sm:rounded-[40px] p-8 sm:p-10 text-center shadow-[0_20px_50px_rgba(0,0,0,0.5)] max-h-[90dvh] overflow-y-auto no-scrollbar relative"
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1/2 bg-emerald-500/5 blur-[50px] pointer-events-none" />
            <div className={`w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6 ${
              life.eventResult.event.category === 'milestone' ? 'bg-amber-500/20 text-amber-400' : 'bg-emerald-500/20 text-emerald-400'
            }`}>
              {life.eventResult.event.category === 'milestone' ? <Trophy className="w-6 h-6 sm:w-8 sm:h-8" /> : <Check className="w-6 h-6 sm:w-8 sm:h-8" />}
            </div>
            <h3 className="text-lg sm:text-xl font-black text-white mb-2 sm:mb-4">{life.eventResult.event.name}</h3>
            <p className="text-xs sm:text-sm text-slate-400 mb-6 sm:mb-8 leading-relaxed font-medium">
              {life.eventResult.message}
            </p>
            <button
              onClick={closeEventResult}
              className="w-full py-3 sm:py-4 bg-emerald-500 text-black rounded-2xl text-[9px] sm:text-[10px] font-black uppercase tracking-widest shadow-lg shadow-emerald-500/20 active:scale-95 transition-all"
            >
              {life.eventResult.confirmText || "Xác nhận"}
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default EventModal;
