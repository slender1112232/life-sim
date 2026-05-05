import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, Clock, Check, Sparkles, GraduationCap, ArrowUpDown, 
  AlertTriangle 
} from 'lucide-react';
import { useGame } from '../../contexts/GameContext';
import { SKILLS } from '../../constants';
import { getStudySpeed } from '../../utils/gameHelpers';

const FREELANCE_SKILL_IDS = [
  'reading_books', 'systems_thinking', 'time_management', 'singing_skill', 'driving_a1', 'driving_b2',
  'english_basic', 'english_comm', 'english_ielts',
  'office_basic', 'design_basic', 'design_graphic',
  'coding_logic', 'coding_basic', 
  'data_analysis', 'public_speaking', 'video_editing', 'social_media_mgmt', 'ai_prompting'
];

const LibraryTab: React.FC = () => {
  const {
    life, expandedLibrarySection, setExpandedLibrarySection,
    bookCategoryFilter, setBookCategoryFilter, startLearningSkill,
    buyAsset, takeSkillExam, retakeSkillExam, RETAKE_FEE
  } = useGame();

  const [examStep, setExamStep] = React.useState<string | null>(null);

  const studySpeed = getStudySpeed(life);

  return (
    <motion.div
      key="library"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6 sm:space-y-8 pb-10"
    >
      {/* Active Learning Progress Tracker */}
      {life.activeLearning ? (
        <div className="bg-gradient-to-br from-blue-600/20 to-zinc-900/40 backdrop-blur-xl border border-blue-500/30 p-4 sm:p-8 rounded-2xl sm:rounded-[32px] shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 blur-[50px] rounded-full -mr-16 -mt-16 group-hover:bg-blue-500/10 transition-all" />
          <div className="relative z-10">
            <div className="flex justify-between items-start mb-6">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-400">
                <BookOpen className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <div className="text-right">
                <div className="text-[10px] text-slate-500 font-black uppercase mb-1">{life.activeLearning.status === 'awaiting_results' ? 'Chờ kết quả' : 'Tiến độ học'}</div>
                <div className="text-lg font-black text-white font-mono">
                  {life.activeLearning.status === 'awaiting_results' 
                    ? `${Math.min(100, Math.round(((life.time - (life.activeLearning.examFinishTime || 0)) / (life.activeLearning.resultWaitDays || 3)) * 100))}%`
                    : `${Math.round(((life.activeLearning.progress || 0) / life.activeLearning.duration) * 100)}%`
                  }
                </div>
              </div>
            </div>
            
            <h3 className="text-xl sm:text-2xl font-black text-white mb-1 tracking-tight">
              {SKILLS.find(s => s.id === life.activeLearning?.skillId)?.name || 'Đang học...'}
            </h3>
            <p className="text-[10px] text-blue-500/80 font-bold uppercase tracking-[0.2em] mb-6">
              {life.activeLearning.status === 'awaiting_results' ? 'Đang chấm bài & Phê duyệt' : 'Đang nghiên cứu chuyên sâu'}
            </p>
            
            <div className="space-y-4">
              <div className="bg-white/5 h-2.5 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.5)]"
                  initial={{ width: 0 }}
                  animate={{ 
                    width: life.activeLearning.status === 'awaiting_results'
                      ? `${Math.min(100, ((life.time - (life.activeLearning.examFinishTime || 0)) / (life.activeLearning.resultWaitDays || 3)) * 100)}%`
                      : `${Math.min(100, ((life.activeLearning.progress || 0) / life.activeLearning.duration) * 100)}%` 
                  }}
                />
              </div>
              
              <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                <div className="flex flex-col">
                  <span className="text-[10px] text-slate-500 font-black uppercase tracking-widest mb-1">
                    {life.activeLearning.status === 'awaiting_results' ? 'Dự kiến có kết quả sau' : 'Thời gian còn lại'}
                  </span>
                  <span className="text-sm font-black text-white">
                    {life.activeLearning.status === 'awaiting_results'
                      ? `~${Math.max(1, (life.activeLearning.resultWaitDays || 3) - (life.time - (life.activeLearning.examFinishTime || 0)))} ngày`
                      : `~${Math.ceil((life.activeLearning.duration - (life.activeLearning.progress || 0)) / studySpeed)} ngày`
                    }
                  </span>
                </div>
                {examStep ? (
                  <div className="flex items-center gap-3 bg-blue-500/10 px-4 py-2.5 rounded-xl border border-blue-500/20">
                    <div className="w-3 h-3 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
                    <span className="text-[9px] font-black text-blue-400 uppercase tracking-widest">{examStep}</span>
                  </div>
                ) : life.activeLearning.status === 'ready_for_exam' ? (
                  <button
                    onClick={() => takeSkillExam(setExamStep)}
                    className="px-6 py-2.5 bg-blue-500 text-white text-[10px] font-black uppercase tracking-widest rounded-xl shadow-lg shadow-blue-500/20 hover:scale-105 active:scale-95 transition-all animate-pulse"
                  >
                    Thi lấy chứng chỉ
                  </button>
                ) : life.activeLearning.status === 'failed_exam' ? (
                  <button
                    onClick={retakeSkillExam}
                    className="px-6 py-2.5 bg-red-500 text-white text-[10px] font-black uppercase tracking-widest rounded-xl shadow-lg shadow-red-500/20 hover:scale-105 active:scale-95 transition-all"
                  >
                    Thi lại ({RETAKE_FEE.toLocaleString()}đ)
                  </button>
                ) : (
                  <div className="text-[9px] text-blue-400 font-black uppercase tracking-widest bg-blue-500/10 px-3 py-1.5 rounded-lg border border-blue-500/20">
                    {life.activeLearning.status === 'awaiting_results' ? 'Đã nộp bài' : 'Đang học tập...'}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-zinc-900/40 backdrop-blur-xl border border-white/5 p-4 sm:p-6 rounded-2xl sm:rounded-[32px] flex items-center gap-4 sm:gap-6 opacity-50">
          <div className="w-12 h-12 sm:w-16 sm:h-16 bg-white/5 rounded-2xl flex items-center justify-center text-slate-600">
            <BookOpen className="w-6 h-6 sm:w-8 sm:h-8" />
          </div>
          <div>
            <h3 className="text-xl font-black text-slate-500">Chưa có khóa học nào</h3>
            <p className="text-[11px] text-slate-600 font-bold uppercase tracking-widest mt-1">Đăng ký học kỹ năng mới ở danh sách bên dưới</p>
          </div>
        </div>
      )}

      {/* Skills & Certifications */}
      <div className="space-y-4">
        <button
          onClick={() => setExpandedLibrarySection(expandedLibrarySection === 'skills' ? 'none' : 'skills')}
          className={`w-full p-4 sm:p-6 rounded-2xl sm:rounded-[32px] border transition-all flex items-center justify-between group ${expandedLibrarySection === 'skills' ? 'bg-emerald-500/10 border-emerald-500/30 backdrop-blur-md' : 'bg-zinc-900/40 backdrop-blur-xl border-white/5 hover:border-white/20 hover:bg-zinc-900/60 transition-all'}`}
        >
          <div className="flex items-center gap-3 sm:gap-4">
            <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center transition-all ${expandedLibrarySection === 'skills' ? 'bg-emerald-500 text-white' : 'bg-white/5 text-slate-500'}`}>
              <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div className="text-left">
              <h3 className="text-lg sm:text-xl font-black text-white tracking-tight">Kỹ năng & Chứng chỉ</h3>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Khóa học mở rộng</span>
                <span className="px-1.5 py-0.5 bg-emerald-500/20 text-emerald-400 text-[9px] font-black rounded-lg">
                  {SKILLS.filter(s => s.cost > 0 && FREELANCE_SKILL_IDS.includes(s.id) && !life.skills.includes(s.id)).length} mới
                </span>
              </div>
            </div>
          </div>
          <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${expandedLibrarySection === 'skills' ? 'bg-emerald-500/20 text-emerald-400 rotate-180' : 'bg-white/5 text-slate-700'}`}>
            <ArrowUpDown className="w-4 h-4" />
          </div>
        </button>

        <AnimatePresence>
          {expandedLibrarySection === 'skills' && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 pb-6">
                {SKILLS.filter(s => s.cost > 0 && FREELANCE_SKILL_IDS.includes(s.id))
                  .sort((a, b) => {
                    const isLearnedA = life.skills.includes(a.id);
                    const isLearnedB = life.skills.includes(b.id);
                    if (isLearnedA && !isLearnedB) return 1;
                    if (!isLearnedA && isLearnedB) return -1;
                    return a.cost - b.cost;
                  })
                  .map(skill => {
                  const isLearned = life.skills.includes(skill.id);
                  const isLearning = life.activeLearning?.skillId === skill.id;
                  const prereqMet = !skill.prerequisiteSkillId || life.skills.includes(skill.prerequisiteSkillId);
                  const canAfford = life.money >= skill.cost;
                  const prereqSkill = skill.prerequisiteSkillId ? SKILLS.find(s => s.id === skill.prerequisiteSkillId) : null;

                  return (
                    <div key={skill.id} className={`group p-4 sm:p-6 rounded-2xl sm:rounded-[28px] border transition-all ${isLearned ? 'bg-emerald-500/5 border-emerald-500/20' : isLearning ? 'bg-blue-500/5 border-blue-500/20' : !prereqMet ? 'bg-black/20 border-white/[0.01] opacity-50' : 'bg-white/[0.03] backdrop-blur-md border-white/5 hover:border-emerald-500/40 shadow-lg hover:shadow-xl hover:bg-white/[0.05]'}`}>
                      <div className="flex justify-between items-start mb-4 sm:mb-6">
                        <div>
                          <h4 className="text-base sm:text-lg font-black text-white group-hover:text-emerald-400 transition-colors">{skill.name}</h4>
                          {skill.buffDesc && (
                            <p className="text-[10px] text-orange-400/80 font-bold italic mt-1">✦ {skill.buffDesc}</p>
                          )}
                        </div>
                        {!isLearned && (
                          <div className="text-sm font-black text-emerald-400 font-mono">{(skill.cost / 1000).toLocaleString()}k</div>
                        )}
                      </div>

                      <div className="flex flex-wrap gap-3 mb-6">
                        <div className="flex items-center gap-1.5">
                          <Clock className="w-3 h-3 text-slate-500" />
                          <span className="text-[10px] text-slate-400 font-bold uppercase">{skill.duration} ngày</span>
                        </div>
                        {prereqSkill && (
                          <div className="flex items-center gap-1.5">
                            <div className={`w-1.5 h-1.5 rounded-full ${prereqMet ? 'bg-emerald-500' : 'bg-red-500'}`} />
                            <span className={`text-[10px] font-bold ${prereqMet ? 'text-slate-400' : 'text-red-400'}`}>Cần: {prereqSkill.name}</span>
                          </div>
                        )}
                      </div>

                      {isLearned ? (
                        <div className="w-full py-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center gap-2">
                          <Check className="w-4 h-4 text-emerald-500" />
                          <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Đã sở hữu</span>
                        </div>
                      ) : (
                        <button
                          onClick={() => startLearningSkill(skill)}
                          disabled={!prereqMet || !canAfford || !!life.activeLearning}
                          className={`w-full py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${prereqMet && canAfford && !life.activeLearning
                            ? 'bg-white text-black hover:scale-[1.02] active:scale-95 shadow-lg'
                            : 'bg-white/5 text-slate-600 cursor-not-allowed'
                            }`}
                        >
                          {life.activeLearning ? 'Đang bận' : !prereqMet ? 'Chưa đủ điều kiện' : 'Đăng ký ngay'}
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bookstore */}
      <div className="space-y-4">
        <button
          onClick={() => setExpandedLibrarySection(expandedLibrarySection === 'books' ? 'none' : 'books')}
          className={`w-full p-4 sm:p-6 rounded-2xl sm:rounded-[32px] border transition-all flex items-center justify-between group ${expandedLibrarySection === 'books' ? 'bg-orange-500/10 border-orange-500/30 backdrop-blur-md' : 'bg-zinc-900/40 backdrop-blur-xl border-white/5 hover:border-white/20 hover:bg-zinc-900/60 transition-all'}`}
        >
          <div className="flex items-center gap-3 sm:gap-4">
            <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center transition-all ${expandedLibrarySection === 'books' ? 'bg-orange-500 text-white' : 'bg-white/5 text-slate-500'}`}>
              <Sparkles className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div className="text-left">
              <h3 className="text-lg sm:text-xl font-black text-white tracking-tight">Nhà sách Tri thức</h3>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Sách & Vật phẩm đặc biệt</span>
                <span className="px-1.5 py-0.5 bg-orange-500/20 text-orange-400 text-[9px] font-black rounded-lg">
                  {life.availableBooks.filter(book => !life.assets.some(a => a.name === book.name)).length} cuốn
                </span>
              </div>
            </div>
          </div>
          <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${expandedLibrarySection === 'books' ? 'bg-orange-500/20 text-orange-400 rotate-180' : 'bg-white/5 text-slate-700'}`}>
            <ArrowUpDown className="w-4 h-4" />
          </div>
        </button>

        <AnimatePresence>
          {expandedLibrarySection === 'books' && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="space-y-6 pt-2 pb-6">
                <div className="flex flex-wrap items-center gap-3 px-2">
                  <div className="flex items-center gap-1.5 bg-white/[0.03] backdrop-blur-md p-1 rounded-xl border border-white/5 shadow-md">
                    {['All', 'Science', 'Arts', 'Finance', 'Literature'].map(cat => (
                      <button
                        key={cat}
                        onClick={() => setBookCategoryFilter(cat)}
                        className={`px-4 py-2 rounded-lg text-[9px] font-black uppercase tracking-wider transition-all ${bookCategoryFilter === cat ? 'bg-orange-500 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
                      >
                        {cat === 'All' ? 'Tất cả' : cat === 'Science' ? 'Khoa học' : cat === 'Arts' ? 'Tâm lý' : cat === 'Finance' ? 'Tài chính' : 'Văn học'}
                      </button>
                    ))}
                  </div>
                  <span className="text-[10px] text-slate-600 font-bold uppercase tracking-tighter ml-auto italic pr-2">Sách sẽ biến mất vĩnh viễn sau khi mua/đọc xong</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {life.availableBooks
                    .filter(book => bookCategoryFilter === 'All' || book.category === bookCategoryFilter)
                    .filter(book => !life.assets.some(a => a.name === book.name))
                    .filter(book => !life.readBookNames.includes(book.name))
                    .map(book => {
                      const canAfford = life.money >= book.price;
                      const isOwned = life.assets.some(a => a.name === book.name);
                      const hasPrereq = book.rewardSkillId ? (() => {
                        const skill = SKILLS.find(s => s.id === book.rewardSkillId);
                        return !skill?.prerequisiteSkillId || life.skills.includes(skill.prerequisiteSkillId);
                      })() : true;
                      const prereqName = book.rewardSkillId ? (() => {
                        const skill = SKILLS.find(s => s.id === book.rewardSkillId);
                        if (!skill?.prerequisiteSkillId) return null;
                        return SKILLS.find(s => s.id === skill.prerequisiteSkillId)?.name;
                      })() : null;

                      return (
                        <div key={book.id} className={`group p-4 sm:p-6 rounded-2xl sm:rounded-[32px] border transition-all flex flex-col justify-between ${isOwned ? 'bg-black/20 border-white/[0.01] opacity-50' : 'bg-white/[0.03] backdrop-blur-md border border-white/5 hover:border-orange-500/40 shadow-lg hover:shadow-xl hover:bg-white/[0.05]'}`}>
                          <div className="mb-4 sm:mb-6">
                            <div className="flex justify-between items-start mb-3 sm:mb-4">
                              <div className="flex gap-3 sm:gap-4">
                                <div className={`w-10 h-10 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl flex items-center justify-center transition-all ${book.type === 'Book_IQ' ? 'bg-blue-500/10 text-blue-400' : book.type === 'Book_EQ' ? 'bg-pink-500/10 text-pink-400' : 'bg-orange-500/10 text-orange-400'}`}>
                                  <Sparkles className="w-5 h-5 sm:w-7 sm:h-7" />
                                </div>
                                <div>
                                  <h4 className="text-base sm:text-lg font-black text-white leading-tight group-hover:text-orange-400 transition-colors">{book.name}</h4>
                                  <div className="text-[10px] text-slate-500 uppercase font-black tracking-widest mt-1">
                                    {book.category === 'Science' ? 'Khoa học' : book.category === 'Arts' ? 'Tâm lý' : book.category === 'Finance' ? 'Tài chính' : 'Văn học'}
                                  </div>
                                </div>
                              </div>
                              <div className="text-emerald-400 font-mono font-black text-base">{(book.price / 1000).toLocaleString()}k</div>
                            </div>

                            <div className="space-y-2">
                              {book.impact && (
                                <div className={`text-[10px] font-black uppercase flex items-center gap-2 ${book.type === 'Book_IQ' ? 'text-blue-400' : 'text-pink-400'}`}>
                                  <div className={`w-1.5 h-1.5 rounded-full ${book.type === 'Book_IQ' ? 'bg-blue-400' : 'bg-pink-400'}`} />
                                  Chỉ số: +{book.impact} {book.type === 'Book_IQ' ? 'IQ' : 'EQ'}
                                </div>
                              )}
                              {book.rewardSkillId && (
                                <div className="text-[10px] text-orange-400 font-black uppercase flex items-center gap-2">
                                  <div className="w-1.5 h-1.5 rounded-full bg-orange-400" />
                                  Mở khóa: {SKILLS.find(s => s.id === book.rewardSkillId)?.name}
                                </div>
                              )}
                              {!hasPrereq && prereqName && (
                                <div className="text-red-400/80 text-[9px] font-black uppercase italic flex items-center gap-2">
                                  <AlertTriangle className="w-3 h-3" /> Yêu cầu: {prereqName}
                                </div>
                              )}
                            </div>
                          </div>

                          <button
                            onClick={() => buyAsset(book)}
                            disabled={!canAfford || !hasPrereq}
                            className={`w-full py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${canAfford && hasPrereq
                              ? 'bg-white text-black hover:scale-[1.02] active:scale-95 shadow-lg'
                              : 'bg-white/5 text-slate-600 cursor-not-allowed'
                              }`}
                          >
                            {!hasPrereq ? 'Chưa đủ trình độ' : canAfford ? 'Mua sách ngay' : 'Không đủ tiền'}
                          </button>
                        </div>
                      );
                    })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default LibraryTab;
