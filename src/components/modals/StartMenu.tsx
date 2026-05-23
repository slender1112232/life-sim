import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight, User, Briefcase, GraduationCap, Heart } from 'lucide-react';
import { useGame } from '../../contexts/GameContext';

interface QuizQuestion {
  question: string;
  subtitle: string;
  placeholder: string;
  icon: React.ComponentType<any>;
  isName?: boolean;
  prefix?: string;
}

const quizQuestions: QuizQuestion[] = [
  {
    question: 'Tên của bạn là gì?',
    subtitle: 'Hãy chọn một danh xưng thật kêu để bắt đầu cuộc đời mới.',
    placeholder: 'Nhập tên của bạn...',
    icon: User,
    isName: true,
  },
  {
    question: 'Tại sao bạn lại muốn sống một cuộc đời mới?',
    subtitle: 'Nghề nghiệp lý tưởng hoặc động lực lớn nhất thôi thúc bạn.',
    placeholder: 'Ví dụ: Kỹ sư phần mềm, Bác sĩ, Kinh doanh...',
    icon: Briefcase,
    prefix: 'Tôi muốn trở thành',
  },
  {
    question: 'Nếu có 10 tỷ ngay lúc này, bạn sẽ làm gì?',
    subtitle: 'Cách bạn dùng tiền nói lên con người và khao khát của bạn.',
    placeholder: 'Ví dụ: Mua nhà cho bố mẹ, khởi nghiệp công nghệ...',
    icon: GraduationCap,
    prefix: 'Tôi sẽ',
  },
  {
    question: 'Hạnh phúc đối với bạn là gì?',
    subtitle: 'Hãy lắng nghe con tim và lựa chọn giá trị sống cốt lõi.',
    placeholder: 'Ví dụ: Sự tự do tài chính, gia đình ấm áp...',
    icon: Heart,
    prefix: 'Với tôi, hạnh phúc là',
  }
];

const StartMenu: React.FC = () => {
  const {
    gamePhase,
    menuStep,
    setMenuStep,
    currentQuizIndex,
    setCurrentQuizIndex,
    quizAnswers,
    setQuizAnswers,
    currentQuizText,
    setCurrentQuizText,
    quizInputRef,
    finishQuiz,
    setTempName
  } = useGame();

  useEffect(() => {
    if (menuStep === 1 && quizInputRef.current) {
      quizInputRef.current.focus();
    }
  }, [menuStep, currentQuizIndex, quizInputRef]);

  if (gamePhase !== 'menu') return null;

  const currentQ = quizQuestions[currentQuizIndex];

  const handleNext = () => {
    if (menuStep === 0) {
      setMenuStep(1);
      return;
    }

    if (!currentQuizText.trim()) return;

    const prefix = currentQ.prefix ? `${currentQ.prefix} ` : '';
    const newAnswers = [...quizAnswers, `${prefix}${currentQuizText}`];
    
    setQuizAnswers(newAnswers);
    setCurrentQuizText('');

    if (currentQuizIndex < quizQuestions.length - 1) {
      setCurrentQuizIndex(currentQuizIndex + 1);
    } else {
      finishQuiz(newAnswers);
    }
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setCurrentQuizText(val);
    if (currentQ.isName) {
      setTempName(val);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        key="menu-bg"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[300] bg-[#020202] overflow-hidden flex flex-col items-center justify-center p-6 group"
      >
        {/* Background Photo */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img
            src="https://images.unsplash.com/photo-1515263487990-61b07816b324?auto=format&fit=crop&w=800&q=95"
            alt=""
            className="w-full h-full object-cover opacity-[0.25] group-hover:scale-105 transition-transform duration-1000 ease-out"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#020202] via-[#020202]/92 to-[#020202]/25" />
        </div>

        {/* Animated Background Elements */}
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary-500/5 blur-[120px] rounded-full animate-pulse relative z-10" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-500/5 blur-[120px] rounded-full animate-pulse relative z-10" />

        <div className="w-full max-w-xl relative z-20">
          {menuStep === 0 ? (
            <motion.div
              key="intro"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              className="text-center"
            >
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-tr from-primary-500 to-emerald-500 rounded-2xl sm:rounded-3xl mx-auto mb-6 sm:mb-8 flex items-center justify-center shadow-2xl shadow-primary-500/20 rotate-12">
                <Sparkles className="w-8 h-8 sm:w-10 sm:h-10 text-white fill-white" />
              </div>
              <h1 className="text-4xl sm:text-6xl font-black text-white mb-4 tracking-tighter leading-none italic uppercase text-shadow-premium">
                LIFE<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-emerald-500">SIMULATOR</span>
              </h1>
              <p className="text-slate-300 font-bold uppercase tracking-[0.2em] sm:tracking-[0.3em] mb-8 sm:mb-12 text-[10px] sm:text-xs text-shadow-subtle">
                Hành trình tìm lại chính mình
              </p>

              <button
                onClick={handleNext}
                className="group relative inline-flex items-center gap-4 px-10 py-5 bg-white text-black font-black uppercase tracking-widest rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-2xl shadow-white/10"
              >
                Bắt đầu hành trình
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <div className="mt-12 text-[8px] font-black text-slate-500 uppercase tracking-widest text-shadow-subtle">
                VERSION 2.0 • BUILT WITH PASSION
              </div>
            </motion.div>
          ) : (
            <motion.div
              key={`quiz-${currentQuizIndex}`}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="w-full bg-zinc-950/85 border border-white/10 p-5 sm:p-10 rounded-3xl sm:rounded-[48px] backdrop-blur-3xl shadow-2xl relative z-20 flex flex-col items-center justify-center text-center"
            >
              <div className="w-full flex justify-between items-center mb-6 sm:mb-8">
                <div className="flex gap-1">
                  {quizQuestions.map((_, i) => (
                    <div
                      key={i}
                      className={`h-1.5 rounded-full transition-all duration-500 ${i <= currentQuizIndex ? 'w-6 sm:w-8 bg-primary-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]' : 'w-3 sm:w-4 bg-white/10'}`}
                    />
                  ))}
                </div>
                <span className="text-[9px] sm:text-[10px] font-black text-slate-355 uppercase tracking-widest text-shadow-subtle">Bước {currentQuizIndex + 1}/{quizQuestions.length}</span>
              </div>

              <div className="w-full mb-6 sm:mb-8 text-center flex flex-col items-center justify-center">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/5 rounded-xl sm:rounded-2xl flex items-center justify-center mb-4 sm:mb-6 text-primary-400 border border-white/5 mx-auto">
                  {currentQ.icon && <currentQ.icon className="w-5 h-5 sm:w-6 sm:h-6" />}
                </div>
                <h2 className="text-xl sm:text-3xl font-black text-white mb-1.5 sm:mb-2 tracking-tight leading-tight text-shadow-premium">{currentQ.question}</h2>
                <p className="text-slate-300 font-medium text-xs sm:text-sm text-shadow-subtle">{currentQ.subtitle}</p>
              </div>

              <div className="w-full relative mb-6 sm:mb-8 group">
                <textarea
                  ref={quizInputRef}
                  autoFocus
                  value={currentQuizText}
                  onChange={handleNameChange}
                  placeholder={currentQ.placeholder}
                  className="w-full bg-black/45 border-2 border-white/10 rounded-2xl sm:rounded-3xl p-4 sm:p-6 text-sm sm:text-lg font-bold placeholder:text-slate-500 focus:border-primary-500/50 focus:bg-black/60 focus:placeholder:text-slate-600 text-white transition-all outline-none min-h-[90px] sm:min-h-[120px] resize-none text-center"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleNext();
                    }
                  }}
                />
                <div className="hidden sm:block absolute bottom-4 right-6 text-[10px] font-bold text-slate-400 uppercase tracking-widest pointer-events-none group-focus-within:text-primary-500/50 transition-colors text-shadow-subtle">
                  Nhấn Enter để tiếp tục
                </div>
              </div>

              <button
                onClick={handleNext}
                disabled={!currentQuizText.trim()}
                className={`w-full py-3 sm:py-4 rounded-xl sm:rounded-2xl font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2 sm:gap-3 ${currentQuizText.trim()
                    ? 'bg-white text-black shadow-xl shadow-white/5 hover:scale-[1.02] active:scale-95'
                    : 'bg-white/5 text-slate-700 cursor-not-allowed'
                  }`}
              >
                Tiếp tục
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </motion.div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default StartMenu;
