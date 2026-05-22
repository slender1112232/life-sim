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
          className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/80"
        >
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 350 }}
            className="bg-[#0a0a0a] border-t sm:border border-white/10 w-full max-w-lg rounded-t-3xl sm:rounded-3xl overflow-hidden shadow-2xl relative max-h-[85dvh] overflow-y-auto no-scrollbar pb-safe"
          >
            {/* MD3 Bottom Sheet Drag Indicator */}
            <div className="w-12 h-1 bg-white/20 rounded-full mx-auto my-3 sm:hidden z-20 relative" />
            <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-full h-1/2 blur-[100px] opacity-20 pointer-events-none ${
              life.activeEvent.category === 'heartwarming' ? 'bg-rose-500' :
              life.activeEvent.category === 'humor' ? 'bg-indigo-500' :
              life.activeEvent.category === 'critical' ? 'bg-amber-500' :
              life.activeEvent.category === 'milestone' ? 'bg-yellow-500' :
              'bg-emerald-500'
            }`} />

            <div className={`p-5 sm:p-8 text-center relative overflow-hidden ${
              life.activeEvent.category === 'heartwarming' ? 'bg-gradient-to-br from-rose-600 to-orange-600' :
              life.activeEvent.category === 'humor' ? 'bg-gradient-to-br from-indigo-600 to-purple-600' :
              life.activeEvent.category === 'critical' ? 'bg-gradient-to-br from-amber-600 to-red-600' :
              life.activeEvent.category === 'milestone' ? 'bg-gradient-to-br from-amber-400 to-yellow-600' :
              'bg-gradient-to-br from-emerald-600 to-teal-600'
            }`}>
              <div className="absolute top-4 right-6 text-white/10 font-display font-black italic text-2xl sm:text-4xl select-none uppercase tracking-tighter">
                {life.activeEvent.category || 'EVENT'}
              </div>

              <div className="w-12 h-12 sm:w-20 sm:h-20 bg-white/20 rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-3 sm:mb-6 backdrop-blur-2xl border border-white/30 shadow-inner group">
                {life.activeEvent.category === 'heartwarming' ? (
                  <Heart className="w-6 h-6 sm:w-10 sm:h-10 text-white fill-white" />
                ) : life.activeEvent.category === 'humor' ? (
                  <Smile className="w-6 h-6 sm:w-10 sm:h-10 text-white" />
                ) : life.activeEvent.category === 'critical' ? (
                  <AlertTriangle className="w-6 h-6 sm:w-10 sm:h-10 text-white" />
                ) : life.activeEvent.category === 'milestone' ? (
                  <Trophy className="w-6 h-6 sm:w-10 sm:h-10 text-white" />
                ) : (
                  <Zap className="w-6 h-6 sm:w-10 sm:h-10 text-white fill-current" />
                )}
              </div>
              
              <h2 className="text-xl sm:text-3xl font-display font-black text-white tracking-tight leading-tight mb-1 drop-shadow-lg px-4">
                {life.activeEvent.name}
              </h2>
              <div className="h-0.5 w-10 sm:h-1 sm:w-14 bg-white/30 rounded-full mx-auto mt-2 sm:mt-3" />
            </div>
            
            <div className="p-5 sm:p-8 relative z-10">
              <p className="text-sm sm:text-base text-slate-200 font-medium leading-relaxed text-center mb-5 sm:mb-8 tracking-tight">
                {life.activeEvent.description}
              </p>
              
              <div className="grid gap-2.5 sm:gap-3.5">
                {life.activeEvent.options?.map((option, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleEventOption(option)}
                    className="w-full p-3.5 sm:p-5 rounded-xl sm:rounded-2xl bg-white/[0.03] border border-white/5 hover:bg-white/[0.08] hover:border-white/15 transition-all text-left group flex items-center justify-between gap-3 active:scale-[0.98]"
                  >
                    <span className="text-xs sm:text-sm font-bold text-slate-100 group-hover:text-white transition-colors flex-1 leading-snug">
                      {option.text}
                    </span>
                    <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl flex items-center justify-center transition-all bg-white/10 text-white/80 group-hover:bg-white group-hover:text-black shrink-0">
                      <Play className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-current translate-x-0.5" />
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
          className="fixed inset-0 z-[101] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/60"
        >
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 350 }}
            className="bg-[#0a0a0a] border-t sm:border border-white/10 w-full max-w-sm rounded-t-3xl sm:rounded-3xl p-6 sm:p-8 text-center shadow-2xl max-h-[85dvh] overflow-y-auto no-scrollbar relative pb-safe"
          >
            {/* MD3 Bottom Sheet Drag Indicator */}
            <div className="w-12 h-1 bg-white/20 rounded-full mx-auto mb-2 sm:hidden relative z-20" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1/2 bg-emerald-500/5 blur-[50px] pointer-events-none" />
            <div className={`w-10 h-10 sm:w-14 sm:h-14 rounded-full flex items-center justify-center mx-auto mb-3.5 sm:mb-5 ${
              life.eventResult.event.category === 'milestone' ? 'bg-amber-500/20 text-amber-400' : 'bg-emerald-500/20 text-emerald-400'
            }`}>
              {life.eventResult.event.category === 'milestone' ? <Trophy className="w-5.5 h-5.5 sm:w-7 sm:h-7" /> : <Check className="w-5.5 h-5.5 sm:w-7 sm:h-7" />}
            </div>
            <h3 className="text-base sm:text-lg font-black text-white mb-1.5 sm:mb-3">{life.eventResult.event.name}</h3>
            <p className="text-xs sm:text-sm text-slate-400 mb-5 sm:mb-6 leading-relaxed font-medium">
              {life.eventResult.message}
            </p>
            <button
              onClick={closeEventResult}
              className="w-full py-2.5 sm:py-3.5 bg-emerald-500 text-black rounded-xl text-[9px] sm:text-[10px] font-black uppercase tracking-widest active:scale-95 transition-all"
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
