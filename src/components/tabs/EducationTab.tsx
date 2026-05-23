import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  GraduationCap, ArrowUpDown, Zap, Sparkles, Play, Pause, Clock,
  Wallet, AlertTriangle, Briefcase, XCircle, ChevronRight, Check, BookOpen
} from 'lucide-react';
import { useGame } from '../../contexts/GameContext';
import { EDUCATION_LABELS, MAJORS, SKILLS, INTENSIVE_STUDY_DAILY_ENERGY_COST } from '../../constants';
import { EducationLevel, EducationType } from '../../types';
import { getStudySpeed } from '../../utils/gameHelpers';
import { formatSemester } from '../../utils/formatters';

const FREELANCE_SKILL_IDS = [
  'reading_books', 'systems_thinking', 'time_management', 'singing_skill', 'driving_a1', 'driving_b2',
  'english_basic', 'english_comm', 'english_ielts',
  'office_basic', 'design_basic', 'design_graphic',
  'coding_logic', 'coding_basic', 
  'data_analysis', 'public_speaking', 'video_editing', 'social_media_mgmt', 'ai_prompting'
];

const SKILL_CATEGORIES: Record<string, string[]> = {
  Tech: ['coding_logic', 'coding_basic', 'ai_prompting', 'office_basic', 'data_analysis'],
  Language: ['english_basic', 'english_comm', 'english_ielts'],
  Finance: ['finance_mindset'],
  Art: ['design_basic', 'design_graphic', 'video_editing', 'social_media_mgmt', 'singing_skill', 'public_speaking'],
};

const EducationTab: React.FC = () => {
  const {
    life, setLife, expandedStudySection, setExpandedStudySection, toggleIntensiveStudy,
    toggleEducationPause, takeEducationExam, retakeEducationExam, bribeEducationExam,
    startEducation, RETAKE_FEE, withdrawEducation, payTuitionDebt,
    expandedLibrarySection, setExpandedLibrarySection,
    bookCategoryFilter, setBookCategoryFilter, startLearningSkill,
    buyAsset, takeSkillExam, retakeSkillExam
  } = useGame();

  const [activeSubTab, setActiveSubTab] = useState<'official' | 'skills' | 'books'>('official');
  const [pendingEnrollment, setPendingEnrollment] = useState<{ level: EducationLevel, type: EducationType } | null>(null);
  const [examStep, setExamStep] = useState<string | null>(null);
  const [skillFilter, setSkillFilter] = useState<'All' | 'Tech' | 'Language' | 'Finance' | 'Art'>('All');

  const studySpeed = getStudySpeed(life);
  const currentSpeed = studySpeed * (life.activeEducation?.isIntensive ? 2 : 1);
  const isHospitalized = !!life.hospitalizedUntil && life.time < life.hospitalizedUntil;
  const canToggleIntensiveOn = !life.activeEducation || life.activeEducation.isIntensive || life.energy >= INTENSIVE_STUDY_DAILY_ENERGY_COST;
  const daysRemaining = life.activeEducation ? Math.ceil((life.activeEducation.duration - (life.activeEducation.totalDaysStudied || 0)) / currentSpeed) : 0;

  const getMajorName = (majorId?: string) => {
    if (!majorId) return '';
    const allMajors = [...MAJORS.Vocational, ...MAJORS.University, ...MAJORS.PHD];
    return allMajors.find(m => m.id === majorId)?.name || '';
  };

  return (
    <motion.div
      key="activities"
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      className="space-y-4 pb-10"
    >
      {/* Tab Sub-Navigation */}
      <div className="flex items-center gap-1 bg-zinc-950 p-1 rounded-xl border border-white/5 w-full">
        <button
          onClick={() => setActiveSubTab('official')}
          className={`flex-1 px-3 py-2 text-[10px] font-black uppercase tracking-wider rounded-lg transition-all ${
            activeSubTab === 'official'
              ? 'bg-white text-black shadow-md'
              : 'text-slate-400 hover:text-white hover:bg-white/5'
          }`}
          style={{ minHeight: '40px' }}
        >
          Chính quy
        </button>
        <button
          onClick={() => setActiveSubTab('skills')}
          className={`flex-1 px-3 py-2 text-[10px] font-black uppercase tracking-wider rounded-lg transition-all relative ${
            activeSubTab === 'skills'
              ? 'bg-white text-black shadow-md'
              : 'text-slate-400 hover:text-white hover:bg-white/5'
          }`}
          style={{ minHeight: '40px' }}
        >
          Kỹ năng
          {life.activeLearning && (
            <div className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-blue-500" />
          )}
        </button>
        <button
          onClick={() => setActiveSubTab('books')}
          className={`flex-1 px-3 py-2 text-[10px] font-black uppercase tracking-wider rounded-lg transition-all ${
            activeSubTab === 'books'
              ? 'bg-white text-black shadow-md'
              : 'text-slate-400 hover:text-white hover:bg-white/5'
          }`}
          style={{ minHeight: '40px' }}
        >
          Nhà sách
        </button>
      </div>

      {/* OFFICIAL SUBTAB */}
      {activeSubTab === 'official' && (
        <div className="space-y-4">
          {/* Tuition Debt Alert */}
          {life.tuitionDebt > 0 && (
            <div className="bg-zinc-950 p-4 rounded-2xl border border-red-500/20 space-y-3 shadow-lg shadow-red-500/5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center text-red-400 flex-shrink-0">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs font-black text-white leading-tight uppercase tracking-wider">
                    Nợ học phí tích lũy
                  </h3>
                  <div className="text-lg font-black text-red-400 font-display mt-0.5 font-mono">
                    {life.tuitionDebt.toLocaleString()}đ
                  </div>
                </div>
              </div>
              <p className="text-[10px] text-slate-400 font-bold leading-normal">
                {life.activeEducation?.isPartTime 
                  ? "Bạn đang học ở chế độ Vừa học vừa làm (Tốc độ học giảm 70%). Cần thanh toán nợ học phí về 0 để quay lại tốc độ học bình thường."
                  : "Cần thanh toán nợ học phí về 0 trước khi đăng ký thi tốt nghiệp."
                }
              </p>
              <button
                onClick={payTuitionDebt}
                className="w-full py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-[10px] font-black uppercase tracking-wider rounded-lg shadow-md transition-all touch-target active:scale-[0.98]"
              >
                Thanh toán nợ học phí
              </button>
            </div>
          )}

          {/* Current Education Section */}
          {life.activeEducation ? (
            <div className="bg-zinc-900/30 border border-white/10 p-4 rounded-2xl space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 flex-shrink-0">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-black text-white leading-tight">
                    {life.activeEducation.level === 'Highschool' ? formatSemester(life.activeEducation.totalDaysStudied || 0) :
                    `Sinh viên ${getMajorName(life.activeEducation.majorId) || EDUCATION_LABELS[life.activeEducation.level]}`}
                  </h3>
                  <div className="text-[10px] text-slate-400 font-bold uppercase mt-0.5">
                    Đang học {EDUCATION_LABELS[life.activeEducation.level]} • Hệ {life.activeEducation.type === 'Private' ? 'Dân lập' : 'Công lập'}
                  </div>
                </div>
              </div>

              {/* Progress */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-[10px] text-slate-500 font-black">
                  <span>TIẾN ĐỘ HỌC</span>
                  <span className="font-mono text-white">
                    {life.activeEducation.status === 'awaiting_results' ? 'Đang chấm điểm' : `${Math.round(((life.activeEducation.totalDaysStudied || 0) / life.activeEducation.duration) * 100)}%`}
                  </span>
                </div>
                <div className="bg-white/5 h-2 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-blue-500"
                    style={{ 
                      width: life.activeEducation.status === 'awaiting_results'
                        ? `${Math.min(100, ((life.time - (life.activeEducation.examFinishTime || 0)) / (life.activeEducation.resultWaitDays || 3)) * 100)}%`
                        : `${Math.min(100, ((life.activeEducation.totalDaysStudied || 0) / life.activeEducation.duration) * 100)}%` 
                    }}
                  />
                </div>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 gap-2 bg-white/[0.02] p-3 rounded-xl border border-white/5">
                <div>
                  <div className="text-[9px] text-slate-500 font-black uppercase">Tốc độ</div>
                  <div className="text-xs font-black text-white">x{currentSpeed.toFixed(2)}</div>
                </div>
                <div>
                  <div className="text-[9px] text-slate-500 font-black uppercase">
                    {life.activeEducation.status === 'awaiting_results' ? 'Có điểm sau' : 'Còn lại'}
                  </div>
                  <div className="text-xs font-black text-blue-400">
                    {life.activeEducation.status === 'awaiting_results'
                      ? `~${Math.max(1, (life.activeEducation.resultWaitDays || 3) - (life.time - (life.activeEducation.examFinishTime || 0)))} ngày`
                      : `~${daysRemaining} ngày`
                    }
                  </div>
                </div>
              </div>

              {/* Actions Grid */}
              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/5">
                <button
                  onClick={toggleIntensiveStudy}
                  disabled={isHospitalized || !canToggleIntensiveOn}
                  className={`flex flex-col items-center justify-center p-2 rounded-xl border transition-all text-center ${
                    life.activeEducation.isIntensive 
                      ? 'bg-blue-600 border-blue-500 text-white shadow-md' 
                      : canToggleIntensiveOn
                        ? 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
                        : 'bg-white/5 border-white/10 text-slate-600 cursor-not-allowed'
                  }`}
                  style={{ minHeight: '44px' }}
                >
                  <Zap className="w-4 h-4 mb-0.5" />
                  <span className="text-[9px] font-black uppercase leading-none">{canToggleIntensiveOn ? 'Học nhanh' : 'Quá mệt'}</span>
                </button>

                <button
                  onClick={toggleEducationPause}
                  disabled={isHospitalized}
                  className={`flex flex-col items-center justify-center p-2 rounded-xl border transition-all text-center ${
                    life.activeEducation.isPaused 
                      ? 'bg-orange-600 border-orange-500 text-white shadow-md' 
                      : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
                  }`}
                  style={{ minHeight: '44px' }}
                >
                  {life.activeEducation.isPaused ? <Play className="w-4 h-4 mb-0.5" /> : <Pause className="w-4 h-4 mb-0.5" />}
                  <span className="text-[9px] font-black uppercase leading-none">{life.activeEducation.isPaused ? 'Học tiếp' : 'Bảo lưu'}</span>
                </button>

                <button
                  onClick={withdrawEducation}
                  disabled={isHospitalized}
                  className={`flex flex-col items-center justify-center p-2 rounded-xl border transition-all text-center ${isHospitalized ? 'border-white/5 bg-white/5 text-slate-600 cursor-not-allowed' : 'border-red-500/20 bg-red-500/5 text-red-400 hover:bg-red-500/10'}`}
                  style={{ minHeight: '44px' }}
                >
                  <XCircle className="w-4 h-4 mb-0.5" />
                  <span className="text-[9px] font-black uppercase leading-none">Nghỉ học</span>
                </button>
              </div>

              {/* Exam Alerts */}
              {(life.activeEducation.status === 'ready_for_exam' || life.activeEducation.status === 'failed_exam') && (
                <div className={`p-3.5 rounded-xl border mt-2 ${life.activeEducation.status === 'failed_exam' ? 'bg-red-500/10 border-red-500/20' : 'bg-blue-500/10 border-blue-500/20'}`}>
                  <div className="text-left mb-2">
                    <h4 className={`text-xs font-black uppercase tracking-wider ${life.activeEducation.status === 'failed_exam' ? 'text-red-400' : 'text-blue-400'}`}>
                      {life.activeEducation.status === 'failed_exam' ? 'Không qua kỳ thi' : 'Dự thi Tốt nghiệp'}
                    </h4>
                    <p className="text-[10px] text-slate-400 mt-0.5">
                      {life.activeEducation.status === 'failed_exam' 
                        ? 'Bạn cần nộp lệ phí để thi lại.' 
                        : life.tuitionDebt > 0
                          ? 'Bạn cần thanh toán nợ học phí về 0 để dự thi tốt nghiệp.'
                          : 'Bạn đã đủ điều kiện tốt nghiệp. Làm bài thi ngay!'}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={life.activeEducation.status === 'ready_for_exam' ? takeEducationExam : retakeEducationExam}
                      disabled={isHospitalized || (life.activeEducation.status === 'ready_for_exam' && life.tuitionDebt > 0)}
                      className={`flex-1 py-2 text-white text-[10px] font-black uppercase tracking-wider rounded-lg shadow-md touch-target transition-all active:scale-[0.98] ${
                        isHospitalized || (life.activeEducation.status === 'ready_for_exam' && life.tuitionDebt > 0)
                          ? 'bg-zinc-800 text-zinc-600 border border-zinc-700/50 cursor-not-allowed shadow-none active:scale-100'
                          : 'bg-blue-600 hover:bg-blue-500'
                      }`}
                    >
                      {life.activeEducation.status === 'ready_for_exam' ? 'Làm bài thi' : `Thi lại (${RETAKE_FEE.toLocaleString()}đ)`}
                    </button>
                    <button
                      onClick={bribeEducationExam}
                      disabled={isHospitalized || (life.activeEducation.status === 'ready_for_exam' && life.tuitionDebt > 0)}
                      className={`px-3 py-2 text-[10px] font-black uppercase tracking-wider rounded-lg border touch-target transition-all active:scale-[0.98] ${
                        isHospitalized || (life.activeEducation.status === 'ready_for_exam' && life.tuitionDebt > 0)
                          ? 'bg-zinc-900/50 border-zinc-800 text-zinc-700 cursor-not-allowed active:scale-100'
                          : 'bg-amber-500/20 text-amber-500 border-amber-500/20 hover:bg-amber-500/30'
                      }`}
                    >
                      Hối lộ (200k)
                    </button>
                  </div>
                </div>
              )}

              {life.examState && !life.examState.isExamining && (
                <div className="p-3.5 rounded-xl border bg-red-500/10 border-red-500/20 mt-2">
                  <div className="text-left mb-2">
                    <h4 className="text-xs font-black uppercase tracking-wider text-red-400">Kỳ thi Lớp {life.examState.grade}</h4>
                    <p className="text-[10px] text-slate-400 mt-0.5">Làm bài thi để tiếp tục lên lớp.</p>
                  </div>
                  <button
                    onClick={() => setLife(prev => ({ ...prev, examState: prev.examState ? { ...prev.examState, isExamining: true } : null }))}
                    disabled={isHospitalized}
                    className={`w-full py-2 text-white text-[10px] font-black uppercase tracking-wider rounded-lg shadow-md touch-target ${isHospitalized ? 'bg-white/5 text-slate-600 cursor-not-allowed' : 'bg-red-600 animate-pulse'}`}
                  >
                    Bắt đầu làm bài
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="p-6 bg-zinc-900/20 border border-dashed border-white/5 rounded-2xl text-center">
              <GraduationCap className="w-8 h-8 mx-auto mb-2 text-slate-600" />
              <p className="text-xs text-slate-500 font-medium">Bạn chưa theo học chương trình nào. Vui lòng đăng ký bên dưới.</p>
            </div>
          )}

          {/* Enrollment Portal */}
          <div className="space-y-3">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest pl-1">Đăng ký Học vấn</h3>
            
            {life.activeEducation ? (
              <div className="p-4 bg-zinc-950/40 border border-white/5 rounded-xl text-center text-slate-500 text-xs italic">
                Hãy hoàn thành chương trình hiện tại trước khi học cấp mới.
              </div>
            ) : pendingEnrollment ? (
              <div className="bg-zinc-950 p-4 rounded-xl border border-white/10 space-y-4">
                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => setPendingEnrollment(null)}
                    className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:bg-white/10 touch-target"
                  >
                    <ChevronRight className="w-4 h-4 rotate-180" />
                  </button>
                  <div>
                    <h3 className="text-xs font-black text-white">Chọn chuyên ngành</h3>
                    <p className="text-[9px] text-slate-500 uppercase tracking-wider">
                      {EDUCATION_LABELS[pendingEnrollment.level]} ({pendingEnrollment.type === 'Public' ? 'Công lập' : 'Dân lập'})
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-2.5">
                  {MAJORS[pendingEnrollment.level as keyof typeof MAJORS]?.map((major) => {
                    const skill = SKILLS.find(s => s.id === major.skillEarned);
                    return (
                      <button
                        key={major.id}
                        onClick={() => {
                          startEducation(pendingEnrollment.level, pendingEnrollment.type, major.id);
                          setPendingEnrollment(null);
                        }}
                        className="bg-white/[0.02] border border-white/5 p-3 rounded-xl hover:border-emerald-500/20 text-left transition-all active:scale-[0.99] flex justify-between items-center"
                        style={{ minHeight: '44px' }}
                      >
                        <div>
                          <h4 className="text-xs font-bold text-white leading-tight">{major.name}</h4>
                          <div className="text-[9px] text-slate-500 mt-0.5">Kỹ năng nhận: {skill?.name}</div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-slate-600" />
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                {/* JuniorHigh to Highschool */}
                {life.education === 'JuniorHigh' && (
                  <div className="grid grid-cols-1 gap-2">
                    <div className="border border-white/10 p-4 rounded-2xl flex flex-col justify-between relative overflow-hidden group bg-zinc-950/40 min-h-[110px]">
                      {/* Background image */}
                      <div className="absolute inset-0 z-0 pointer-events-none">
                        <img
                          src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=600&q=92"
                          alt=""
                          className="w-full h-full object-cover opacity-35 group-hover:scale-102 transition-transform duration-700 ease-out"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/95 via-zinc-950/60 to-zinc-950/20" />
                      </div>

                      <div className="mb-2 relative z-10">
                        <h4 className="text-xs font-black text-white text-shadow-premium">THPT Công lập</h4>
                        <p className="text-[10px] text-slate-200 mt-1 text-shadow-subtle">360 ngày • Hoàn toàn miễn phí.</p>
                      </div>
                      <button onClick={() => startEducation('Highschool', 'Public')} className="w-full py-2 bg-white text-black text-[10px] font-black uppercase tracking-wider rounded-lg shadow-sm touch-target relative z-10">Nhập học</button>
                    </div>

                    <div className="border border-white/10 p-4 rounded-2xl flex flex-col justify-between relative overflow-hidden group bg-zinc-950/40 min-h-[110px]">
                      {/* Background image */}
                      <div className="absolute inset-0 z-0 pointer-events-none">
                        <img
                          src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=600&q=92"
                          alt=""
                          className="w-full h-full object-cover opacity-40 group-hover:scale-102 transition-transform duration-700 ease-out"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/95 via-zinc-950/60 to-zinc-950/20" />
                      </div>

                      <div className="mb-2 relative z-10">
                        <h4 className="text-xs font-black text-indigo-300 text-shadow-premium">THPT Dân lập (Chất lượng cao)</h4>
                        <p className="text-[10px] text-slate-200 mt-1 text-shadow-subtle">300 ngày • Học sớm, tăng IQ/EQ (+5 chỉ số khi tốt nghiệp).</p>
                      </div>
                      <button onClick={() => startEducation('Highschool', 'Private')} className="w-full py-2 bg-indigo-600 text-white text-[10px] font-black uppercase tracking-wider rounded-lg shadow-sm touch-target relative z-10">Nhập học (10tr)</button>
                    </div>
                  </div>
                )}

                {/* Highschool to Uni/Vocational */}
                {life.education === 'Highschool' && (
                  <div className="space-y-3">
                    <div className="border border-white/10 p-4 rounded-2xl space-y-3 relative overflow-hidden group bg-zinc-950/40">
                      {/* Background image */}
                      <div className="absolute inset-0 z-0 pointer-events-none">
                        <img
                          src="https://images.unsplash.com/photo-1498243691581-b145c3f54a91?auto=format&fit=crop&w=600&q=92"
                          alt=""
                          className="w-full h-full object-cover opacity-35 group-hover:scale-102 transition-transform duration-700 ease-out"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/95 via-zinc-950/60 to-zinc-950/20" />
                      </div>

                      <div className="relative z-10">
                        <h4 className="text-xs font-black text-white flex items-center gap-1.5 text-shadow-premium">
                          <GraduationCap className="w-4 h-4 text-blue-400" /> Đại học Chính quy
                        </h4>
                        <p className="text-[10px] text-slate-200 mt-1 text-shadow-subtle">Học chuyên ngành chuyên sâu để ứng tuyển vị trí quản lý.</p>
                        <div className="text-[9px] text-slate-300 mt-1 font-bold text-shadow-subtle">
                          • Công lập (600 ngày): 5tr + 158k/ngày<br/>
                          • Dân lập (480 ngày): 20tr + 791k/ngày (Tặng buff Elite Network)
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 relative z-10">
                        <button onClick={() => setPendingEnrollment({ level: 'University', type: 'Public' })} className="py-2 bg-white text-black text-[9px] font-black uppercase tracking-wider rounded-lg shadow-sm touch-target">Học Công lập</button>
                        <button onClick={() => setPendingEnrollment({ level: 'University', type: 'Private' })} className="py-2 bg-indigo-600 text-white text-[9px] font-black uppercase tracking-wider rounded-lg shadow-sm touch-target">Học Dân lập</button>
                      </div>
                    </div>

                    <div className="border border-white/10 p-4 rounded-2xl space-y-3 relative overflow-hidden group bg-zinc-950/40">
                      {/* Background image */}
                      <div className="absolute inset-0 z-0 pointer-events-none">
                        <img
                          src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=92"
                          alt=""
                          className="w-full h-full object-cover opacity-35 group-hover:scale-102 transition-transform duration-700 ease-out"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/95 via-zinc-950/60 to-zinc-950/20" />
                      </div>

                      <div className="relative z-10">
                        <h4 className="text-xs font-black text-white flex items-center gap-1.5 text-shadow-premium">
                          <Briefcase className="w-4 h-4 text-orange-400" /> Trung cấp / Nghề
                        </h4>
                        <p className="text-[10px] text-slate-200 mt-1 text-shadow-subtle">Đào tạo nhanh, sớm tham gia thị trường lao động.</p>
                        <div className="text-[9px] text-slate-300 mt-1 font-bold text-shadow-subtle">
                          • Công lập (300 ngày): 2tr + 126k/ngày<br/>
                          • Dân lập (240 ngày): 6tr + 475k/ngày
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 relative z-10">
                        <button onClick={() => setPendingEnrollment({ level: 'Vocational', type: 'Public' })} className="py-2 bg-white text-black text-[9px] font-black uppercase tracking-wider rounded-lg shadow-sm touch-target">Học Công lập</button>
                        <button onClick={() => setPendingEnrollment({ level: 'Vocational', type: 'Private' })} className="py-2 bg-orange-600 text-white text-[9px] font-black uppercase tracking-wider rounded-lg shadow-sm touch-target">Học Dân lập</button>
                      </div>
                    </div>
                  </div>
                )}

                {/* University to PHD */}
                {life.education === 'University' && (
                  <div className="border border-white/10 p-4 rounded-2xl space-y-3 relative overflow-hidden group bg-zinc-950/40">
                    {/* Background image */}
                    <div className="absolute inset-0 z-0 pointer-events-none">
                      <img
                        src="https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=600&q=92"
                        alt=""
                        className="w-full h-full object-cover opacity-35 group-hover:scale-102 transition-transform duration-700 ease-out"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/95 via-zinc-950/60 to-zinc-950/20" />
                    </div>

                    <div className="relative z-10">
                      <h4 className="text-xs font-black text-purple-300 flex items-center gap-1.5 text-shadow-premium">
                        <Sparkles className="w-4 h-4" /> Nghiên cứu sinh Tiến sĩ (PHD)
                      </h4>
                      <p className="text-[10px] text-slate-200 mt-1 text-shadow-subtle">Đỉnh cao học vấn. Tốt nghiệp sẽ giúp mở khóa vị trí CEO.</p>
                      <div className="text-[9px] text-slate-300 mt-1 font-bold text-shadow-subtle">
                        • Công lập (450 ngày): 7.5tr + 316k/ngày<br/>
                        • Dân lập (360 ngày): 30tr + 1.5tr/ngày
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2 relative z-10">
                      <button onClick={() => setPendingEnrollment({ level: 'PHD', type: 'Public' })} className="py-2 bg-white text-black text-[9px] font-black uppercase tracking-wider rounded-lg shadow-sm touch-target">Học Công lập</button>
                      <button onClick={() => setPendingEnrollment({ level: 'PHD', type: 'Private' })} className="py-2 bg-purple-600 text-white text-[9px] font-black uppercase tracking-wider rounded-lg shadow-sm touch-target">Học Dân lập</button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* SKILLS SUBTAB */}
      {activeSubTab === 'skills' && (
        <div className="space-y-4">
          {/* Active Skill learning progress */}
          {life.activeLearning ? (
            <div className="bg-gradient-to-br from-blue-600/10 to-zinc-900/30 border border-blue-500/20 p-4 rounded-xl relative overflow-hidden">
              <div className="flex justify-between items-start mb-4">
                <div className="w-9 h-9 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 flex-shrink-0">
                  <BookOpen className="w-4 h-4" />
                </div>
                <div className="text-right">
                  <div className="text-[9px] text-slate-500 font-bold uppercase">{life.activeLearning.status === 'awaiting_results' ? 'Đang chấm điểm' : 'Tiến độ'}</div>
                  <div className="text-base font-black text-white font-mono">
                    {life.activeLearning.status === 'awaiting_results' 
                      ? `${Math.min(100, Math.round(((life.time - (life.activeLearning.examFinishTime || 0)) / (life.activeLearning.resultWaitDays || 3)) * 100))}%`
                      : `${Math.round(((life.activeLearning.progress || 0) / life.activeLearning.duration) * 100)}%`
                    }
                  </div>
                </div>
              </div>

              <h3 className="text-sm font-black text-white mb-1">
                {SKILLS.find(s => s.id === life.activeLearning?.skillId)?.name || 'Đang nghiên cứu...'}
              </h3>
              <p className="text-[9px] text-blue-400 font-bold uppercase tracking-wider mb-4">
                {life.activeLearning.status === 'awaiting_results' ? 'Đang duyệt kết quả' : 'Tự học kỹ năng'}
              </p>

              <div className="space-y-3">
                <div className="bg-white/5 h-2 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-500"
                    style={{ 
                      width: life.activeLearning.status === 'awaiting_results'
                        ? `${Math.min(100, ((life.time - (life.activeLearning.examFinishTime || 0)) / (life.activeLearning.resultWaitDays || 3)) * 100)}%`
                        : `${Math.min(100, ((life.activeLearning.progress || 0) / life.activeLearning.duration) * 100)}%` 
                    }}
                  />
                </div>

                <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/5">
                  <div>
                    <span className="text-[8px] text-slate-500 font-black uppercase tracking-wider block">Thời gian học</span>
                    <span className="text-xs font-bold text-white">
                      {life.activeLearning.status === 'awaiting_results'
                        ? `~${Math.max(1, (life.activeLearning.resultWaitDays || 3) - (life.time - (life.activeLearning.examFinishTime || 0)))} ngày`
                        : `~${Math.ceil((life.activeLearning.duration - (life.activeLearning.progress || 0)) / studySpeed)} ngày`
                      }
                    </span>
                  </div>

                  {examStep ? (
                    <div className="flex items-center gap-2 bg-blue-500/10 px-3 py-1.5 rounded-lg border border-blue-500/20">
                      <div className="w-3 h-3 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
                      <span className="text-[9px] font-black text-blue-400 uppercase tracking-widest">{examStep}</span>
                    </div>
                  ) : life.activeLearning.status === 'ready_for_exam' ? (
                    <button
                      onClick={() => takeSkillExam(setExamStep)}
                      className="px-4 py-2 bg-blue-500 text-white text-[10px] font-black uppercase tracking-wider rounded-lg shadow-md animate-pulse touch-target"
                    >
                      Thi lấy chứng chỉ
                    </button>
                  ) : life.activeLearning.status === 'failed_exam' ? (
                    <button
                      onClick={retakeSkillExam}
                      className="px-4 py-2 bg-red-500 text-white text-[10px] font-black uppercase tracking-wider rounded-lg shadow-md touch-target"
                    >
                      Thi lại ({RETAKE_FEE.toLocaleString()}đ)
                    </button>
                  ) : (
                    <div className="text-[9px] text-blue-400 font-black uppercase tracking-wider bg-blue-500/10 px-3 py-1 rounded-lg border border-blue-500/20">
                      {life.activeLearning.status === 'awaiting_results' ? 'Đã nộp bài' : 'Đang nghiên cứu'}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="p-4 bg-zinc-900/20 border border-dashed border-white/5 rounded-xl text-center text-slate-500 text-xs italic">
              Chưa đăng ký học kỹ năng nào. Chọn danh sách kỹ năng bên dưới.
            </div>
          )}

          {/* Skills List */}
          <div className="space-y-2">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest pl-1">Danh sách Kỹ năng</h3>

            {/* Skill Filter Pills */}
            <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-hide">
              {(['All', 'Tech', 'Language', 'Finance', 'Art'] as const).map(f => (
                <button
                  key={f}
                  onClick={() => setSkillFilter(f)}
                  className={`px-3.5 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-wider transition-all whitespace-nowrap touch-target ${
                    skillFilter === f
                      ? 'bg-blue-500 text-white shadow-md shadow-blue-500/20'
                      : 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {f === 'All' ? 'Tất cả' : f === 'Tech' ? '💻 Công nghệ' : f === 'Language' ? '🌐 Ngoại ngữ' : f === 'Finance' ? '📈 Tài chính' : '🎨 Sáng tạo'}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-2.5">
              {SKILLS.filter(s => {
                if (!s.cost || !FREELANCE_SKILL_IDS.includes(s.id)) return false;
                if (skillFilter === 'All') return true;
                return (SKILL_CATEGORIES[skillFilter] || []).includes(s.id);
              })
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
                    <div 
                      key={skill.id} 
                      className={`p-3 rounded-xl border flex justify-between items-center gap-3 transition-all ${
                        isLearned 
                          ? 'bg-emerald-500/5 border-emerald-500/20' 
                          : isLearning 
                            ? 'bg-blue-500/5 border-blue-500/20' 
                            : !prereqMet 
                              ? 'bg-black/20 border-white/[0.01] opacity-50' 
                              : 'bg-white/[0.02] border-white/5 hover:border-emerald-500/20'
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-bold text-white truncate leading-snug">{skill.name}</h4>
                          {!isLearned && (
                            <span className="text-[10px] font-black text-emerald-400 font-mono flex-shrink-0">{(skill.cost / 1000).toLocaleString()}k</span>
                          )}
                        </div>
                        {skill.buffDesc && (
                          <p className="text-[9px] text-orange-400/80 font-bold italic truncate mt-0.5">✦ {skill.buffDesc}</p>
                        )}
                        <div className="flex items-center gap-2 mt-1 text-[9px] text-slate-500 font-bold">
                          <span>{skill.duration} ngày</span>
                          {prereqSkill && (
                            <span className={prereqMet ? 'text-slate-500' : 'text-red-400'}>
                              • Yêu cầu: {prereqSkill.name}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex-shrink-0">
                        {isLearned ? (
                          <div className="px-2.5 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-lg flex items-center gap-1">
                            <Check className="w-3.5 h-3.5 text-emerald-500" />
                            <span className="text-[8px] font-black text-emerald-500 uppercase">Sở hữu</span>
                          </div>
                        ) : (
                          <button
                            onClick={() => startLearningSkill(skill)}
                            disabled={isHospitalized || !prereqMet || !canAfford || !!life.activeLearning}
                            className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-wider transition-all touch-target ${
                              !isHospitalized && prereqMet && canAfford && !life.activeLearning
                                ? 'bg-white text-black hover:scale-102 active:scale-95 shadow-md'
                                : 'bg-white/5 text-slate-600 cursor-not-allowed'
                            }`}
                          >
                            {life.activeLearning ? 'Bận' : !prereqMet ? 'Thiếu khóa học' : 'Học'}
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        </div>
      )}

      {/* BOOKS SUBTAB */}
      {activeSubTab === 'books' && (
        <div className="space-y-4">
          {/* Bookstore Filter Category chips */}
          <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-hide">
            {(['All', 'Science', 'Arts', 'Finance', 'Literature'] as const).map(cat => (
              <button
                key={cat}
                onClick={() => setBookCategoryFilter(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-wider transition-all whitespace-nowrap touch-target ${
                  bookCategoryFilter === cat 
                    ? 'bg-orange-500 text-white shadow-md shadow-orange-500/20' 
                    : 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10'
                }`}
              >
                {cat === 'All' ? '📚 Tất cả' : cat === 'Science' ? '🔬 Khoa học' : cat === 'Arts' ? '🧠 Tâm lý' : cat === 'Finance' ? '💰 Tài chính' : '📖 Văn học'}
              </button>
            ))}
          </div>

          <div className="text-[9px] text-slate-500 font-bold italic px-1">
            * Sách sẽ biến mất sau khi đọc xong.
          </div>

          {/* Bookstore List */}
          <div className="grid grid-cols-1 gap-2.5">
            {life.availableBooks
              .filter(book => {
                if (bookCategoryFilter === 'All') return true;
                if (bookCategoryFilter === 'Arts') return book.category === 'Arts' || book.category === 'SelfHelp';
                if (bookCategoryFilter === 'Literature') return book.category === 'Fiction';
                return book.category === bookCategoryFilter;
              })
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
                  <div 
                    key={book.id} 
                    className={`p-3 rounded-xl border flex justify-between items-center gap-3 transition-all ${
                      isOwned 
                        ? 'bg-black/20 border-white/[0.01] opacity-50' 
                        : 'bg-white/[0.02] border-white/5 hover:border-orange-500/20 shadow-md'
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className="text-xs font-bold text-white truncate leading-snug">{book.name}</h4>
                        <span className="text-sm font-bold text-emerald-400 font-mono flex-shrink-0">{(book.price / 1000).toLocaleString()}k</span>
                      </div>
                      <div className="text-[9px] text-slate-500 uppercase font-black tracking-widest mt-0.5">
                        {book.category === 'Science' ? 'Khoa học' : book.category === 'Arts' ? 'Tâm lý' : book.category === 'SelfHelp' ? 'Tâm lý' : book.category === 'Finance' ? 'Tài chính' : 'Văn học'}
                      </div>
                      
                      <div className="space-y-0.5 mt-1 text-[9px] font-bold">
                        {book.impact && (
                          <div className={book.type === 'Book_IQ' ? 'text-blue-400' : 'text-pink-400'}>
                            +{book.impact} {book.type === 'Book_IQ' ? 'IQ' : 'EQ'}
                          </div>
                        )}
                        {book.rewardSkillId && (
                          <div className="text-orange-400">
                            Kỹ năng: {SKILLS.find(s => s.id === book.rewardSkillId)?.name}
                          </div>
                        )}
                        <div className="text-slate-500">
                          ⏱ {(book as any).duration || 7} ngày đọc
                        </div>
                        {!hasPrereq && prereqName && (
                          <div className="text-red-400 flex items-center gap-1 uppercase tracking-tighter">
                            <AlertTriangle className="w-2.5 h-2.5 flex-shrink-0" /> Cần: {prereqName}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex-shrink-0">
                      <button
                        onClick={() => buyAsset(book)}
                        disabled={!canAfford || !hasPrereq}
                        className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-wider transition-all touch-target ${
                          canAfford && hasPrereq
                            ? 'bg-white text-black hover:scale-102 active:scale-95 shadow-md'
                            : 'bg-white/5 text-slate-600 cursor-not-allowed'
                        }`}
                      >
                        {!hasPrereq ? 'Chưa đủ trình' : canAfford ? 'Mua sách' : 'Thiếu tiền'}
                      </button>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default EducationTab;
