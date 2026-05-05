import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  GraduationCap, ArrowUpDown, Zap, Sparkles, Play, Pause, Clock,
  Wallet, AlertTriangle, Briefcase, XCircle, ChevronRight, RotateCcw
} from 'lucide-react';
import { useGame } from '../../contexts/GameContext';
import { EDUCATION_LABELS, EDUCATION_TYPES, MAJORS, SKILLS } from '../../constants';
import { EducationLevel, EducationType } from '../../types';
import { getStudySpeed } from '../../utils/gameHelpers';

const EducationTab: React.FC = () => {
  const {
    life, setLife, expandedStudySection, setExpandedStudySection, toggleIntensiveStudy,
    toggleEducationPause, takeEducationExam, retakeEducationExam, bribeEducationExam,
    payTuition, startEducation, RETAKE_FEE, withdrawEducation
  } = useGame();

  const [pendingEnrollment, setPendingEnrollment] = React.useState<{ level: EducationLevel, type: EducationType } | null>(null);

  const studySpeed = getStudySpeed(life);
  const currentSpeed = studySpeed * (life.activeEducation?.isIntensive ? 2 : 1);
  const daysRemaining = life.activeEducation ? Math.ceil((life.activeEducation.duration - (life.activeEducation.totalDaysStudied || 0)) / currentSpeed) : 0;

  return (
    <motion.div
      key="activities"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6 sm:space-y-8 pb-10"
    >
      {/* Current Education */}
      {life.activeEducation && (
        <div className="space-y-4">
          <button
            onClick={() => setExpandedStudySection(expandedStudySection === 'current' ? 'none' : 'current')}
            className={`w-full p-4 sm:p-6 rounded-2xl sm:rounded-[32px] border transition-all flex items-center justify-between group ${expandedStudySection === 'current' ? 'bg-blue-500/10 border-blue-500/30 backdrop-blur-md' : 'bg-zinc-900/40 backdrop-blur-xl border-white/5 hover:border-white/20 hover:bg-zinc-900/60'}`}
          >
            <div className="flex items-center gap-3 sm:gap-4">
              <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center transition-all ${expandedStudySection === 'current' ? 'bg-blue-500 text-white' : 'bg-white/5 text-slate-500'}`}>
                <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <div className="text-left">
                <h3 className="text-lg sm:text-xl font-black text-white tracking-tight">Học vấn hiện tại</h3>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{EDUCATION_LABELS[life.activeEducation.level]}</span>
                  <span className="px-1.5 py-0.5 bg-blue-500/20 text-blue-400 text-[9px] font-black rounded-lg">
                    {Math.round(((life.activeEducation.totalDaysStudied || 0) / life.activeEducation.duration) * 100)}%
                  </span>
                </div>
              </div>
            </div>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${expandedStudySection === 'current' ? 'bg-blue-500/20 text-blue-400 rotate-180' : 'bg-white/5 text-slate-700'}`}>
              <ArrowUpDown className="w-4 h-4" />
            </div>
          </button>

          <AnimatePresence>
            {expandedStudySection === 'current' && life.activeEducation && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="bg-zinc-900/50 border border-white/5 rounded-2xl sm:rounded-[32px] p-4 sm:p-8 space-y-6 sm:space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Progress & Stats */}
                    <div className="space-y-6">
                      <div className="space-y-2">
                        <div className="flex justify-between items-end px-1">
                          <span className="text-[10px] text-slate-500 font-black uppercase tracking-widest">
                            {life.activeEducation.status === 'awaiting_results' ? 'Đang chấm điểm' : 'Tiến độ kỳ học'}
                          </span>
                          <span className="text-sm font-black text-white font-mono">
                            {life.activeEducation.status === 'awaiting_results'
                              ? `${Math.min(100, Math.round(((life.time - (life.activeEducation.examFinishTime || 0)) / (life.activeEducation.resultWaitDays || 3)) * 100))}%`
                              : `${life.activeEducation.totalDaysStudied} / ${life.activeEducation.duration} ngày`
                            }
                          </span>
                        </div>
                        <div className="bg-white/5 h-3 rounded-full overflow-hidden p-0.5 border border-white/5">
                          <motion.div
                            className="h-full bg-blue-500 rounded-full shadow-[0_0_15px_rgba(59,130,246,0.5)]"
                            initial={{ width: 0 }}
                            animate={{ 
                              width: life.activeEducation.status === 'awaiting_results'
                                ? `${Math.min(100, ((life.time - (life.activeEducation.examFinishTime || 0)) / (life.activeEducation.resultWaitDays || 3)) * 100)}%`
                                : `${Math.min(100, ((life.activeEducation.totalDaysStudied || 0) / life.activeEducation.duration) * 100)}%` 
                            }}
                          />
                        </div>
                      </div>

                      <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-400">
                            <Zap className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Tốc độ tiếp thu</div>
                            <div className="text-sm font-black text-white">x{currentSpeed.toFixed(2)}</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-[10px] text-slate-500 font-black uppercase tracking-widest">
                            {life.activeEducation.status === 'awaiting_results' ? 'Kết quả có sau' : 'Dự kiến hoàn thành'}
                          </div>
                          <div className="text-sm font-black text-blue-400">
                            {life.activeEducation.status === 'awaiting_results'
                              ? `~${Math.max(1, (life.activeEducation.resultWaitDays || 3) - (life.time - (life.activeEducation.examFinishTime || 0)))} ngày`
                              : `~${daysRemaining} ngày`
                            }
                          </div>
                        </div>
                      </div>

                      {/* Buffs */}
                      <div className="flex flex-wrap gap-2">
                        {life.activeEducation.type === 'Private' && (
                          <div className="px-3 py-1.5 bg-indigo-500/10 border border-indigo-500/20 rounded-xl flex items-center gap-2">
                            <Sparkles className="w-3 h-3 text-indigo-400" />
                            <span className="text-[9px] font-black text-indigo-400 uppercase">Đặc quyền Dân lập</span>
                          </div>
                        )}
                        {life.skills.includes('reading_books') && (
                          <div className="px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center gap-2">
                            <Sparkles className="w-3 h-3 text-emerald-400" />
                            <span className="text-[9px] font-black text-emerald-400 uppercase">Kỹ năng đọc (+15%)</span>
                          </div>
                        )}
                        {life.skills.includes('systems_thinking') && (
                          <div className="px-3 py-1.5 bg-indigo-500/10 border border-indigo-500/20 rounded-xl flex items-center gap-2">
                            <Zap className="w-3 h-3 text-indigo-400" />
                            <span className="text-[9px] font-black text-indigo-400 uppercase">Tư duy hệ thống (+5%)</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Settings */}
                    <div className="space-y-4">
                      <div className="text-[10px] text-slate-500 font-black uppercase tracking-widest px-1">Tùy chỉnh học tập</div>
                      <div className="grid gap-3">
                        <button
                          onClick={toggleIntensiveStudy}
                          className={`p-3 sm:p-4 rounded-2xl border transition-all flex items-center justify-between group ${life.activeEducation.isIntensive ? 'bg-blue-500 border-blue-500 text-white shadow-lg' : 'bg-white/5 border-white/10 text-slate-400 hover:border-white/20'}`}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center transition-all ${life.activeEducation.isIntensive ? 'bg-white/20' : 'bg-white/5'}`}>
                              <Zap className="w-4 h-4 sm:w-5 sm:h-5" />
                            </div>
                            <div className="text-left">
                              <div className="text-[11px] font-black uppercase tracking-wider">Học tăng cường (x2)</div>
                              <div className={`text-[9px] font-bold ${life.activeEducation.isIntensive ? 'text-blue-100' : 'text-slate-500'}`}>
                                Chi phí: {(life.activeEducation.isPaused || (life.activeEducation.status && life.activeEducation.status !== 'studying') || life.examState) ? '0đ (Tạm dừng)' : '50.000đ'} / ngày
                              </div>
                            </div>
                          </div>
                          <div className={`w-10 h-5 rounded-full relative transition-colors ${life.activeEducation.isIntensive ? 'bg-white/30' : 'bg-white/10'}`}>
                            <motion.div 
                              animate={{ x: life.activeEducation.isIntensive ? 20 : 4 }}
                              className="absolute top-1 w-3 h-3 rounded-full bg-white shadow-sm"
                            />
                          </div>
                        </button>

                        <button
                          onClick={toggleEducationPause}
                          className={`p-3 sm:p-4 rounded-2xl border transition-all flex items-center justify-between group ${life.activeEducation.isPaused ? 'bg-orange-500 border-orange-500 text-white shadow-lg' : 'bg-white/5 border-white/10 text-slate-400 hover:border-white/20'}`}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center transition-all ${life.activeEducation.isPaused ? 'bg-white/20' : 'bg-white/5'}`}>
                              {life.activeEducation.isPaused ? <Play className="w-4 h-4 sm:w-5 sm:h-5" /> : <Pause className="w-4 h-4 sm:w-5 sm:h-5" />}
                            </div>
                            <div className="text-left">
                              <div className="text-[11px] font-black uppercase tracking-wider">{life.activeEducation.isPaused ? 'Tiếp tục học' : 'Tạm nghỉ / Bảo lưu'}</div>
                              <div className={`text-[9px] font-bold ${life.activeEducation.isPaused ? 'text-orange-100' : 'text-slate-500'}`}>Dừng tích lũy ngày học</div>
                            </div>
                          </div>
                          <div className={`w-10 h-5 rounded-full relative transition-colors ${life.activeEducation.isPaused ? 'bg-white/30' : 'bg-white/10'}`}>
                            <motion.div 
                              animate={{ x: life.activeEducation.isPaused ? 20 : 4 }}
                              className="absolute top-1 w-3 h-3 rounded-full bg-white shadow-sm"
                            />
                          </div>
                        </button>

                        <button
                          onClick={withdrawEducation}
                          className="p-4 rounded-2xl border border-red-500/20 bg-red-500/5 text-red-400 hover:bg-red-500/10 transition-all flex items-center justify-between group"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center">
                              <XCircle className="w-5 h-5" />
                            </div>
                            <div className="text-left">
                              <div className="text-[11px] font-black uppercase tracking-wider">Thôi học / Nghỉ hẳn</div>
                              <div className="text-[9px] font-bold text-red-400/60">Xóa bỏ hoàn toàn tiến trình học</div>
                            </div>
                          </div>
                          <ChevronRight className="w-4 h-4 text-red-500/40 group-hover:text-red-500 transition-colors" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Alerts & Exams */}
                  <AnimatePresence>
                    {(life.activeEducation.status === 'ready_for_exam' || life.activeEducation.status === 'failed_exam') && (
                      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className={`p-6 rounded-[32px] border ${life.activeEducation.status === 'failed_exam' ? 'bg-red-500/10 border-red-500/20' : 'bg-blue-500/10 border-blue-500/20'}`}>
                        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                          <div className="flex items-center gap-4">
                            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${life.activeEducation.status === 'failed_exam' ? 'bg-red-500/20 text-red-400' : 'bg-blue-500/20 text-blue-400 animate-pulse'}`}>
                              <GraduationCap className="w-7 h-7" />
                            </div>
                            <div className="text-left">
                              <h4 className={`text-lg font-black uppercase tracking-tight ${life.activeEducation.status === 'failed_exam' ? 'text-red-400' : 'text-blue-400'}`}>
                                {life.activeEducation.status === 'failed_exam' ? 'Kết quả không đạt' : 'Kỳ thi tốt nghiệp'}
                              </h4>
                              <p className="text-[10px] text-slate-500 font-bold max-w-md">
                                {life.activeEducation.status === 'failed_exam' ? 'Bạn cần nộp lệ phí để thi lại hoặc cải thiện chỉ số để tăng tỷ lệ đỗ.' : 'Đã đến lúc kiểm tra những gì bạn đã học. Hãy chuẩn bị tâm lý thật tốt!'}
                              </p>
                            </div>
                          </div>
                          <div className="flex gap-3 w-full md:w-auto">
                            <button
                              onClick={life.activeEducation.status === 'ready_for_exam' ? takeEducationExam : retakeEducationExam}
                              className={`flex-1 md:flex-none px-8 py-4 text-[10px] font-black uppercase tracking-widest rounded-2xl shadow-xl transition-all active:scale-95 ${life.activeEducation.status === 'failed_exam' ? 'bg-red-500 text-white' : 'bg-blue-600 text-white'}`}
                            >
                              {life.activeEducation.status === 'ready_for_exam' ? 'Bắt đầu dự thi' : `Thi lại (${RETAKE_FEE.toLocaleString()}đ)`}
                            </button>
                            <button
                              onClick={bribeEducationExam}
                              className="px-6 py-4 bg-amber-500/20 hover:bg-amber-500/30 text-amber-500 text-[10px] font-black uppercase tracking-widest rounded-2xl border border-amber-500/30 transition-all active:scale-95"
                            >
                              Hối lộ (200k)
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {life.activeEducation.status === 'awaiting_results' && (
                      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="p-6 rounded-[32px] border bg-blue-500/10 border-blue-500/20 shadow-xl shadow-blue-500/5">
                        <div className="flex items-center gap-4">
                          <div className="w-14 h-14 rounded-2xl bg-blue-500/20 text-blue-400 flex items-center justify-center animate-pulse">
                            <Clock className="w-7 h-7" />
                          </div>
                          <div className="text-left">
                            <h4 className="text-lg font-black uppercase tracking-tight text-blue-400">Đang chờ công bố kết quả</h4>
                            <p className="text-[10px] text-slate-500 font-bold italic">Hệ thống đang xử lý bài thi của bạn. Vui lòng chờ vài ngày để nhận bảng điểm chính thức.</p>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {life.activeEducation.status === 'awaiting_tuition' && (
                      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="p-6 rounded-[32px] border bg-red-500/10 border-red-500/20 shadow-xl shadow-red-500/5">
                        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                          <div className="flex items-center gap-4">
                            <div className="w-14 h-14 rounded-2xl bg-red-500/20 text-red-400 flex items-center justify-center">
                              <Wallet className="w-7 h-7" />
                            </div>
                            <div className="text-left">
                              <h4 className="text-lg font-black uppercase tracking-tight text-red-400">Hết hạn học phí</h4>
                              <p className="text-[10px] text-slate-500 font-bold">Vui lòng nộp học phí kỳ tiếp theo để tiếp tục chương trình học.</p>
                            </div>
                          </div>
                          <button
                            onClick={payTuition}
                            className="w-full md:w-auto px-10 py-4 bg-red-600 text-white text-[10px] font-black uppercase tracking-widest rounded-2xl shadow-xl shadow-red-500/20 transition-all hover:bg-red-500 active:scale-95 animate-pulse"
                          >
                            Đóng học phí ({Math.floor(EDUCATION_TYPES[life.activeEducation.level][life.activeEducation.type].cost / Math.ceil(life.activeEducation.duration / 90)).toLocaleString()}đ)
                          </button>
                        </div>
                      </motion.div>
                    )}

                    {life.examState && !life.examState.isExamining && (
                      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="p-6 rounded-[32px] border bg-red-500/10 border-red-500/20 shadow-xl shadow-red-500/5">
                        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                          <div className="flex items-center gap-4">
                            <div className="w-14 h-14 rounded-2xl bg-red-500/20 text-red-400 flex items-center justify-center">
                              <AlertTriangle className="w-7 h-7" />
                            </div>
                            <div className="text-left">
                              <h4 className="text-lg font-black uppercase tracking-tight text-red-400">Kỳ thi định kỳ Lớp {life.examState.grade}</h4>
                              <p className="text-[10px] text-slate-500 font-bold">Hoàn thành bài thi để có thể tiếp tục lên lớp.</p>
                            </div>
                          </div>
                          <button
                            onClick={() => setLife(prev => ({ ...prev, examState: prev.examState ? { ...prev.examState, isExamining: true } : null }))}
                            className="w-full md:w-auto px-10 py-4 bg-red-600 text-white text-[10px] font-black uppercase tracking-widest rounded-2xl shadow-xl shadow-red-500/20 transition-all hover:bg-red-500 active:scale-95 animate-pulse"
                          >
                            Bắt đầu làm bài
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* Enrollment Portal */}
      <div className="space-y-4">
        <button
          onClick={() => setExpandedStudySection(expandedStudySection === 'enroll' ? 'none' : 'enroll')}
          className={`w-full p-6 rounded-[32px] border transition-all flex items-center justify-between group ${expandedStudySection === 'enroll' ? 'bg-emerald-500/10 border-emerald-500/30 backdrop-blur-md' : 'bg-zinc-900/40 backdrop-blur-xl border-white/5 hover:border-white/20 hover:bg-zinc-900/60'}`}
        >
          <div className="flex items-center gap-4">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${expandedStudySection === 'enroll' ? 'bg-emerald-500 text-white' : 'bg-white/5 text-slate-500'}`}>
              <Sparkles className="w-6 h-6" />
            </div>
            <div className="text-left">
              <h3 className="text-xl font-black text-white tracking-tight">Cổng Tuyển sinh</h3>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Lựa chọn con đường học vấn</span>
                {!life.activeEducation && (
                  <span className="px-1.5 py-0.5 bg-emerald-500/20 text-emerald-400 text-[9px] font-black rounded-lg animate-pulse">Sẵn sàng</span>
                )}
              </div>
            </div>
          </div>
          <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${expandedStudySection === 'enroll' ? 'bg-emerald-500/20 text-emerald-400 rotate-180' : 'bg-white/5 text-slate-700'}`}>
            <ArrowUpDown className="w-4 h-4" />
          </div>
        </button>

        <AnimatePresence>
          {expandedStudySection === 'enroll' && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="pt-2 pb-6">
                {life.activeEducation ? (
                  <div className="p-8 bg-black/20 border border-dashed border-white/10 rounded-[32px] text-center">
                    <p className="text-slate-500 font-bold italic text-sm">Bạn đang theo học một chương trình chính quy. Hãy hoàn thành nó trước khi đăng ký học vấn mới.</p>
                  </div>
                ) : pendingEnrollment ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="space-y-8"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <button 
                          onClick={() => setPendingEnrollment(null)}
                          className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:bg-white/10 transition-all"
                        >
                          <ChevronRight className="w-5 h-5 rotate-180" />
                        </button>
                        <div>
                          <h3 className="text-2xl font-black text-white">Chọn chuyên ngành</h3>
                          <p className="text-[11px] text-slate-500 font-bold uppercase tracking-widest">
                            {EDUCATION_LABELS[pendingEnrollment.level]} - {pendingEnrollment.type === 'Public' ? 'Công lập' : 'Dân lập'}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {MAJORS[pendingEnrollment.level as keyof typeof MAJORS]?.map((major) => {
                        const skill = SKILLS.find(s => s.id === major.skillEarned);
                        return (
                          <button
                            key={major.id}
                            onClick={() => {
                              startEducation(pendingEnrollment.level, pendingEnrollment.type, major.id);
                              setPendingEnrollment(null);
                            }}
                            className="bg-white/[0.03] backdrop-blur-md border border-white/5 p-6 rounded-[24px] hover:border-emerald-500/30 hover:bg-white/[0.05] transition-all text-left group"
                          >
                            <div className="flex justify-between items-start mb-4">
                              <div className="w-10 h-10 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white transition-all">
                                <Sparkles className="w-5 h-5" />
                              </div>
                              <div className="px-2 py-1 bg-white/5 rounded-lg text-[9px] font-black text-slate-500 uppercase">
                                Chuyên ngành
                              </div>
                            </div>
                            <h4 className="text-lg font-black text-white mb-1 group-hover:text-emerald-400 transition-colors">{major.name}</h4>
                            <div className="flex items-center gap-1.5">
                              <Zap className="w-3 h-3 text-slate-500" />
                              <span className="text-[10px] text-slate-500 font-bold">Kỹ năng: <span className="text-emerald-400/80">{skill?.name}</span></span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                ) : (
                  <div className="space-y-10">
                    {/* 1. THPT */}
                    {life.education === 'JuniorHigh' && (
                      <div className="space-y-6">
                        <div className="flex items-center gap-2 px-4 py-1.5 bg-blue-500/10 border border-blue-500/20 rounded-full w-fit">
                          <span className="text-[9px] font-black text-blue-400 uppercase tracking-widest">Tuyển sinh Trung học Phổ thông</span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                          <div className="bg-white/[0.03] backdrop-blur-md border border-white/5 p-5 sm:p-8 rounded-2xl sm:rounded-[32px] hover:border-blue-500/30 hover:bg-white/[0.05] transition-all flex flex-col justify-between group shadow-xl">
                            <div>
                              <div className="flex justify-between items-start mb-3 sm:mb-4">
                                <h3 className="text-xl sm:text-2xl font-black text-white group-hover:text-blue-400 transition-colors">THPT Công lập</h3>
                                <div className="text-right">
                                  <div className="text-[10px] text-slate-500 font-black uppercase mb-0.5">Thời gian</div>
                                  <div className="text-sm font-black text-white">360 ngày</div>
                                </div>
                              </div>
                              <p className="text-sm text-slate-400 mb-6">Chương trình chuẩn quốc gia, miễn phí học phí hoàn toàn.</p>
                            </div>
                            <button onClick={() => startEducation('Highschool', 'Public')} className="w-full py-4 bg-white text-black text-[10px] font-black uppercase tracking-widest rounded-2xl shadow-lg hover:scale-[1.02] active:scale-95 transition-all">Nhập học ngay</button>
                          </div>
                          <div className="bg-white/[0.03] backdrop-blur-md border border-white/5 p-5 sm:p-8 rounded-2xl sm:rounded-[32px] hover:border-indigo-500/30 hover:bg-white/[0.05] transition-all flex flex-col justify-between group shadow-xl">
                            <div>
                              <div className="flex justify-between items-start mb-3 sm:mb-4">
                                <h3 className="text-xl sm:text-2xl font-black text-white group-hover:text-indigo-400 transition-colors">THPT Dân lập</h3>
                                <div className="text-right">
                                  <div className="text-[10px] text-slate-500 font-black uppercase mb-0.5">Thời gian</div>
                                  <div className="text-sm font-black text-indigo-400">300 ngày</div>
                                </div>
                              </div>
                              <div className="mb-6 space-y-2 text-[11px] text-slate-300 font-bold">
                                <div className="flex gap-2 items-center"><Sparkles className="w-3.5 h-3.5 text-indigo-400" /> Tốt nghiệp sớm 2 tháng</div>
                                <div className="flex gap-2 items-center"><Sparkles className="w-3.5 h-3.5 text-indigo-400" /> Tăng dần IQ/EQ khi học</div>
                                <div className="flex gap-2 items-center"><Sparkles className="w-3.5 h-3.5 text-indigo-400" /> Thưởng +5 IQ & EQ lúc ra trường</div>
                              </div>
                            </div>
                            <button onClick={() => startEducation('Highschool', 'Private')} className="w-full py-4 bg-indigo-600 text-white text-[10px] font-black uppercase tracking-widest rounded-2xl shadow-lg hover:scale-[1.02] active:scale-95 transition-all">Nhập học (Quý 1: 50tr)</button>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* 2. Đại học & Nghề */}
                    {life.education === 'Highschool' && (
                      <div className="space-y-6">
                        <div className="flex items-center gap-2 px-4 py-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-full w-fit">
                          <span className="text-[9px] font-black text-emerald-400 uppercase tracking-widest">Đại học & Đào tạo Nghề</span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                          <div className="bg-white/[0.03] backdrop-blur-md border border-white/5 p-5 sm:p-8 rounded-2xl sm:rounded-[32px] hover:border-blue-500/30 hover:bg-white/[0.05] transition-all flex flex-col justify-between group shadow-xl">
                            <div>
                              <div className="flex justify-between items-start mb-4 sm:mb-6">
                                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-400">
                                  <GraduationCap className="w-6 h-6 sm:w-7 sm:h-7" />
                                </div>
                              </div>
                              <h3 className="text-xl sm:text-2xl font-black text-white mb-2 group-hover:text-blue-400 transition-colors">Đại học Chính quy</h3>
                              <p className="text-[12px] text-slate-400 leading-relaxed mb-4">Mở khóa các vị trí quản lý và chuyên gia cao cấp với mức lương hấp dẫn.</p>
                              
                              <div className="space-y-2 mb-4 text-[11px] font-bold">
                                <div className="flex justify-between"><span className="text-slate-500">Công lập (600 ngày):</span><span className="text-emerald-400">100tr</span></div>
                                <div className="flex justify-between"><span className="text-slate-500">Dân lập (480 ngày):</span><span className="text-indigo-400">400tr</span></div>
                              </div>

                              <div className="mb-6 bg-indigo-500/10 border border-indigo-500/20 p-3 rounded-xl">
                                <div className="text-[9px] font-black uppercase text-indigo-400 mb-1.5 flex items-center gap-1.5"><Sparkles className="w-3 h-3"/> Đặc quyền Dân lập</div>
                                <ul className="text-[10px] text-indigo-200/80 space-y-1 font-bold">
                                  <li>• Tốt nghiệp sớm hơn 4 tháng</li>
                                  <li>• Tăng IQ/EQ liên tục & Thưởng +5 khi ra trường</li>
                                  <li>• Miễn phí kỹ năng "Mạng lưới Elite"</li>
                                </ul>
                              </div>
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                              <button onClick={() => setPendingEnrollment({ level: 'University', type: 'Public' })} className="py-4 bg-white text-black text-[10px] font-black uppercase tracking-widest rounded-2xl hover:scale-105 transition-all">Công lập (Q1: 15tr)</button>
                              <button onClick={() => setPendingEnrollment({ level: 'University', type: 'Private' })} className="py-4 bg-indigo-600 text-white text-[10px] font-black uppercase tracking-widest rounded-2xl hover:scale-105 transition-all">Dân lập (Q1: 66tr)</button>
                            </div>
                          </div>

                          <div className="bg-white/[0.03] backdrop-blur-md border border-white/5 p-5 sm:p-8 rounded-2xl sm:rounded-[32px] hover:border-orange-500/30 hover:bg-white/[0.05] transition-all flex flex-col justify-between group shadow-xl">
                            <div>
                              <div className="flex justify-between items-start mb-4 sm:mb-6">
                                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-orange-500/10 rounded-2xl flex items-center justify-center text-orange-400">
                                  <Briefcase className="w-6 h-6 sm:w-7 sm:h-7" />
                                </div>
                              </div>
                              <h3 className="text-xl sm:text-2xl font-black text-white mb-2 group-hover:text-orange-400 transition-colors">Trung cấp / Nghề</h3>
                              <p className="text-[12px] text-slate-400 leading-relaxed mb-4">Tập trung kỹ năng tay nghề, thời gian đào tạo ngắn, nhanh tham gia thị trường.</p>
                              
                              <div className="space-y-2 mb-4 text-[11px] font-bold">
                                <div className="flex justify-between"><span className="text-slate-500">Công lập (300 ngày):</span><span className="text-emerald-400">40tr</span></div>
                                <div className="flex justify-between"><span className="text-slate-500">Dân lập (240 ngày):</span><span className="text-orange-400">120tr</span></div>
                              </div>

                              <div className="mb-6 bg-orange-500/10 border border-orange-500/20 p-3 rounded-xl">
                                <div className="text-[9px] font-black uppercase text-orange-400 mb-1.5 flex items-center gap-1.5"><Sparkles className="w-3 h-3"/> Đặc quyền Dân lập</div>
                                <ul className="text-[10px] text-orange-200/80 space-y-1 font-bold">
                                  <li>• Tốt nghiệp sớm hơn 2 tháng</li>
                                  <li>• Tăng IQ/EQ liên tục & Thưởng +5 khi ra trường</li>
                                </ul>
                              </div>
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                              <button onClick={() => setPendingEnrollment({ level: 'Vocational', type: 'Public' })} className="py-4 bg-white text-black text-[10px] font-black uppercase tracking-widest rounded-2xl hover:scale-105 transition-all">Công lập (Q1: 10tr)</button>
                              <button onClick={() => setPendingEnrollment({ level: 'Vocational', type: 'Private' })} className="py-4 bg-orange-600 text-white text-[10px] font-black uppercase tracking-widest rounded-2xl hover:scale-105 transition-all">Dân lập (Q1: 40tr)</button>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* 3. Tiến sĩ */}
                    {life.education === 'University' && (
                      <div className="space-y-6">
                        <div className="flex items-center gap-2 px-4 py-1.5 bg-purple-500/10 border border-purple-500/20 rounded-full w-fit">
                          <span className="text-[9px] font-black text-purple-400 uppercase tracking-widest">Nghiên cứu sinh Tiến sĩ</span>
                        </div>
                        <div className="bg-gradient-to-br from-purple-900/20 to-zinc-900/40 backdrop-blur-xl border border-purple-500/30 p-5 sm:p-8 rounded-2xl sm:rounded-[40px] flex flex-col md:flex-row justify-between items-center gap-6 sm:gap-8 group shadow-2xl">
                          <div className="flex-1">
                            <h3 className="text-2xl sm:text-3xl font-black text-white mb-2 group-hover:text-purple-400 transition-colors">Tiến sĩ / PHD</h3>
                            <p className="text-sm text-slate-400 mb-4 max-w-lg">Đỉnh cao tri thức. Yêu cầu nỗ lực và IQ cực cao nhưng mở ra cơ hội trở thành chuyên gia đầu ngành hoặc CEO.</p>
                            
                            <div className="grid grid-cols-2 gap-4 mb-4 max-w-md text-[11px] font-bold">
                              <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                                <div className="text-[9px] text-slate-500 uppercase mb-1">Công lập (450 ngày)</div>
                                <div className="text-emerald-400 text-sm">150tr</div>
                              </div>
                              <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                                <div className="text-[9px] text-slate-500 uppercase mb-1">Dân lập (360 ngày)</div>
                                <div className="text-purple-400 text-sm">600tr</div>
                              </div>
                            </div>

                            <div className="bg-purple-500/10 border border-purple-500/20 p-3 rounded-xl max-w-md mb-6 md:mb-0">
                              <div className="text-[9px] font-black uppercase text-purple-400 mb-1.5 flex items-center gap-1.5"><Sparkles className="w-3 h-3"/> Đặc quyền Dân lập</div>
                              <ul className="text-[10px] text-purple-200/80 space-y-1 font-bold">
                                <li>• Tốt nghiệp sớm hơn 3 tháng</li>
                                <li>• Tăng IQ/EQ liên tục & Thưởng +5 khi ra trường</li>
                                <li>• Miễn phí kỹ năng "Mạng lưới Elite"</li>
                              </ul>
                            </div>
                          </div>
                          <div className="flex flex-col gap-3 w-full md:w-auto">
                            <button onClick={() => setPendingEnrollment({ level: 'PHD', type: 'Public' })} className="px-10 py-4 bg-white text-black text-[10px] font-black uppercase tracking-widest rounded-2xl hover:scale-105 transition-all shadow-xl">Công lập (Q1: 30tr)</button>
                            <button onClick={() => setPendingEnrollment({ level: 'PHD', type: 'Private' })} className="px-10 py-4 bg-purple-600 text-white text-[10px] font-black uppercase tracking-widest rounded-2xl hover:scale-105 transition-all shadow-xl">Dân lập (Q1: 150tr)</button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default EducationTab;
