import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Briefcase, AlertCircle, CheckCircle2, ChevronRight } from 'lucide-react';
import { useGame } from '../../contexts/GameContext';
import { INTERVIEW_QUESTIONS, JOBS } from '../../constants';

const InterviewModal: React.FC = () => {
  const { life, submitInterviewAnswer } = useGame();

  if (!life.interviewState) return null;

  const currentJob = JOBS.find(j => j.id === life.interviewState?.jobId);
  const questions = INTERVIEW_QUESTIONS[life.interviewState.jobId] || INTERVIEW_QUESTIONS.default;
  const currentQuestion = questions[life.interviewState.currentQuestionIndex];
  
  const eqStrikeBonus = Math.floor(Math.max(0, life.eq - 100) / 10);
  const singingBuff = life.skills.includes('singing_skill') ? 1 : 0;
  const eliteBuff = life.skills.includes('elite_network') ? 2 : 0;
  const systemsThinkingBonus = life.skills.includes('systems_thinking') ? 1 : 0;
  const maxInterviewStrikes = 2 + (life.lifestyle.rentLevel >= 3 ? 2 : life.lifestyle.rentLevel >= 2 ? 1 : 0) + eqStrikeBonus + singingBuff + eliteBuff + systemsThinkingBonus;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[120] bg-black/95 flex items-end sm:items-center justify-center p-0 sm:p-4"
      >
        <motion.div
          initial={{ y: "100%", scale: 1 }}
          animate={{ y: 0, scale: 1 }}
          exit={{ y: "100%", scale: 1 }}
          transition={{ type: "spring", damping: 30, stiffness: 350 }}
          className="bg-[#0f0f0f] border-t sm:border border-white/10 w-full max-w-xl h-full sm:h-auto sm:max-h-[90dvh] rounded-none sm:rounded-[40px] overflow-hidden shadow-2xl relative flex flex-col"
        >
          {/* Header */}
          <div className="bg-primary-500/10 p-5 sm:p-10 pt-[calc(1.25rem+env(safe-area-inset-top,0px))] sm:pt-10 border-b border-white/5 relative overflow-hidden flex-shrink-0">
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <Briefcase className="w-32 h-32" />
            </div>
            
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-primary-500/20 rounded-xl flex items-center justify-center text-primary-400">
                  <Briefcase className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-[11px] font-black uppercase tracking-widest text-primary-500">Phỏng vấn xin việc</h2>
                  <h3 className="text-base sm:text-xl font-black text-white tracking-tight">{currentJob?.name}</h3>
                </div>
              </div>
              
              <div className="flex items-center gap-6">
                <div className="flex-1">
                  <div className="flex justify-between text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">
                    <span>Tiến độ phỏng vấn</span>
                    <span>{life.interviewState.currentQuestionIndex + 1}/{questions.length}</span>
                  </div>
                  <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-primary-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]"
                      initial={{ width: 0 }}
                      animate={{ width: `${((life.interviewState.currentQuestionIndex + 1) / questions.length) * 100}%` }}
                    />
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Cơ hội còn lại</div>
                  <div className="flex gap-1 justify-end">
                    {Array.from({ length: maxInterviewStrikes }).map((_, i) => (
                      <div 
                        key={i} 
                        className={`w-4 h-1.5 rounded-full transition-all ${i < maxInterviewStrikes - life.interviewState!.strikes ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.4)]' : 'bg-red-500/20'}`} 
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Question Area */}
          <div className="p-5 sm:p-10 flex-1 overflow-y-auto no-scrollbar">
            <div className="flex items-start gap-3 sm:gap-4 mb-6 sm:mb-8">
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 text-xs font-black text-white">
                ?
              </div>
              <p className="text-base sm:text-xl font-bold text-white leading-snug tracking-tight">
                "{currentQuestion.question}"
              </p>
            </div>

            <div className="grid gap-3">
              {currentQuestion.options.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => submitInterviewAnswer(idx)}
                  className="group w-full p-4 sm:p-5 rounded-xl sm:rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-primary-500/50 transition-all text-left flex items-center justify-between gap-4 active:scale-[0.98] touch-target"
                >
                  <span className="text-xs sm:text-sm font-bold text-slate-300 group-hover:text-white transition-colors">{option}</span>
                  <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-slate-600 group-hover:bg-primary-500 group-hover:text-white transition-all shrink-0">
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="p-4 sm:p-8 bg-[#0c0c0c] border-t border-white/5 text-center flex-shrink-0 pb-[calc(1rem+env(safe-area-inset-bottom,0px))] sm:pb-8">
            <div className="flex items-center justify-center gap-2 text-slate-500">
              <AlertCircle className="w-3.5 h-3.5" />
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest">Gợi ý: Chỉ số EQ cao giúp bạn có thêm cơ hội sửa sai</span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default InterviewModal;
