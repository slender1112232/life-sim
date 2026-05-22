import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GraduationCap, AlertCircle, ChevronRight } from 'lucide-react';
import { useGame } from '../../contexts/GameContext';
import { EXAM_QUESTIONS_G10, EXAM_QUESTIONS_G11, EXAM_QUESTIONS_G12 } from '../../constants';

const ExamModal: React.FC = () => {
  const { life, submitHSExamAnswer } = useGame();

  if (!life.examState || !life.examState.isExamining) return null;

  const questions = life.examState.grade === 10 ? EXAM_QUESTIONS_G10 : 
                    life.examState.grade === 11 ? EXAM_QUESTIONS_G11 : 
                    EXAM_QUESTIONS_G12;
  const currentQuestion = questions[life.examState.currentExamQuestionIndex];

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
          <div className="bg-emerald-500/10 p-5 sm:p-10 pt-[calc(1.25rem+env(safe-area-inset-top,0px))] sm:pt-10 border-b border-white/5 relative overflow-hidden flex-shrink-0">
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <GraduationCap className="w-32 h-32" />
            </div>
            
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-emerald-500/20 rounded-xl flex items-center justify-center text-emerald-400">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-[11px] font-black uppercase tracking-widest text-emerald-500">Kỳ thi học kỳ</h2>
                  <h3 className="text-base sm:text-xl font-black text-white tracking-tight">Kiểm tra kiến thức Lớp {life.examState.grade}</h3>
                </div>
              </div>
              
              <div className="flex items-center gap-6">
                <div className="flex-1">
                  <div className="flex justify-between text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">
                    <span>Câu hỏi</span>
                    <span>{life.examState.currentExamQuestionIndex + 1}/3</span>
                  </div>
                  <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                       className="h-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]"
                      initial={{ width: 0 }}
                      animate={{ width: `${((life.examState.currentExamQuestionIndex + 1) / 3) * 100}%` }}
                    />
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Số lỗi (Max 3)</div>
                  <div className="flex gap-1 justify-end">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className={`w-4 h-1.5 rounded-full ${i <= life.examState!.strikes ? 'bg-red-500' : 'bg-white/10'}`} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="p-5 sm:p-10 flex-1 overflow-y-auto no-scrollbar">
            <div className="flex items-start gap-3 sm:gap-4 mb-6 sm:mb-8">
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 text-xs font-black text-white">
                ?
              </div>
              <p className="text-base sm:text-xl font-bold text-white leading-snug tracking-tight italic">
                "{currentQuestion.question}"
              </p>
            </div>

            <div className="grid gap-3">
              {currentQuestion.options.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => submitHSExamAnswer(idx)}
                  className="group w-full p-4 sm:p-5 rounded-xl sm:rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-emerald-500/50 transition-all text-left flex items-center justify-between gap-4 active:scale-[0.98] touch-target"
                >
                  <span className="text-xs sm:text-sm font-bold text-slate-300 group-hover:text-white transition-colors">{option}</span>
                  <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-slate-600 group-hover:bg-emerald-500 group-hover:text-white transition-all shrink-0">
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="p-4 sm:p-8 bg-[#0c0c0c] border-t border-white/5 text-center flex-shrink-0 pb-[calc(1rem+env(safe-area-inset-bottom,0px))] sm:pb-8">
            <div className="flex items-center justify-center gap-2 text-slate-500">
              <AlertCircle className="w-3.5 h-3.5" />
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest">Gợi ý: Chỉ số IQ cao giúp bạn dễ đạt kết quả tốt</span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ExamModal;
