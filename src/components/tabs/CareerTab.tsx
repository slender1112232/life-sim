import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Briefcase, Zap, RotateCcw, Clock, Building2, ArrowUpDown, 
  GraduationCap, Award, Wallet, Shirt, Car as CarIcon, Home, Sparkles 
} from 'lucide-react';
import { useGame } from '../../contexts/GameContext';
import { SKILLS, JOBS, BROKER_FEE, FOOD_LEVELS, RENT_LEVELS, TRANSPORT_LEVELS, FREELANCE_ENERGY_COST } from '../../constants';
import { EducationLevel } from '../../types';

const EDU_RANKS: Record<EducationLevel, number> = { 'JuniorHigh': 0, 'Highschool': 1, 'Vocational': 2, 'University': 3, 'PHD': 4 };

const CareerTab: React.FC = () => {
  const {
    life, setLife, sortedJobs, jobEduFilter, setJobEduFilter, jobSort, setJobSort,
    expandedCareerSection, setExpandedCareerSection, applyJob, applyFreelance,
    quitFreelance, startInterview, refreshFreelanceMarket, 
    freelanceSort, setFreelanceSort, showOnlyQualified, setShowOnlyQualified, sortedFreelanceJobs,
    showNotification, setConfirmDialog, RETAKE_FEE, retakeJobInterview, dismissJobApplication, dailyStats,
    requestPromotion, resignJob
  } = useGame();
  const isHospitalized = !!life.hospitalizedUntil && life.time < life.hospitalizedUntil;

  return (
    <motion.div
      key="career"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6 sm:space-y-8 pb-10"
    >
      {/* Current Employment Status */}
      <div className="flex flex-col gap-4">
        {/* Main Job Status */}
        {life.currentJob ? (
          <div className="flex flex-col gap-2">
            <div className="bg-gradient-to-br from-blue-900/20 to-zinc-900/40 backdrop-blur-xl border border-blue-500/30 p-3 sm:p-4 rounded-2xl shadow-xl flex items-center gap-3 sm:gap-4 group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 blur-[50px] rounded-full -mr-16 -mt-16 group-hover:bg-blue-500/10 transition-all" />
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-400 flex-shrink-0 relative z-10">
                <Briefcase className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <div className="flex-1 min-w-0 relative z-10">
                <h3 className="text-base sm:text-lg font-black text-white truncate leading-tight">{life.currentJob.name}</h3>
                <p className="text-[9px] text-blue-400/80 font-bold uppercase tracking-wider mt-0.5">
                  {life.currentJob.company} • Thâm niên {life.jobExperience[life.currentJob.id] || 0} ngày
                </p>
              </div>
              <div className="text-right flex flex-col items-end flex-shrink-0 relative z-10 px-1 sm:px-2">
                <span className="text-[8px] text-slate-500 font-black uppercase mb-0.5 tracking-tighter">Thu nhập (Gross)</span>
                <span className="text-base font-black text-emerald-400 font-mono">{dailyStats.jobGross.toLocaleString()}đ</span>
                {(dailyStats.iqMultiplier > 1 || (1 + Math.max(0, (life.eq - 100) * 0.001) > 1)) && (
                  <span className="text-[8px] text-blue-400 font-bold tracking-tight">Gồm thưởng IQ & EQ</span>
                )}
              </div>
              <button
                onClick={() => {
                  setConfirmDialog({
                    title: "Nghỉ việc",
                    message: "Bạn có chắc chắn muốn thôi việc? Các quyền lợi và thâm niên sẽ bị mất.",
                    onConfirm: () => {
                      resignJob();
                      setConfirmDialog(null);
                    }
                  });
                }}
                className="p-3 bg-red-500/10 hover:bg-red-500/20 text-red-500 rounded-xl transition-all relative z-10"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>

            {/* Promotion Progress */}
            {life.currentJob.nextJobId && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-zinc-900/60 backdrop-blur-xl border border-amber-500/20 p-4 rounded-2xl space-y-3 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 blur-[40px] rounded-full -mr-12 -mt-12" />
                
                <div className="flex justify-between items-center relative z-10">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    <span className="text-[10px] font-black text-white uppercase tracking-widest">Tiến độ thăng chức</span>
                  </div>
                  <span className="text-xs font-black text-amber-400 font-mono">{Math.floor(life.jobProgress || 0)}%</span>
                </div>
                
                <div className="bg-white/5 h-2 rounded-full overflow-hidden relative z-10">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${life.jobProgress || 0}%` }}
                    className="h-full bg-gradient-to-r from-amber-600 to-yellow-400 shadow-[0_0_10px_rgba(251,191,36,0.3)]"
                  />
                </div>
                
                <div className="flex justify-between items-center relative z-10">
                  <p className="text-[9px] text-slate-500 font-bold uppercase tracking-tight">
                    {life.jobProgress >= 100 
                      ? "Đã đủ thâm niên để thăng chức!" 
                      : `Tốc độ thăng tiến (+${(Math.max(0.1, life.eq / 100)).toFixed(1)}%/ngày) phụ thuộc vào EQ`}
                  </p>
                  {life.jobProgress >= 100 && (
                    <motion.button
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      whileHover={{ scale: 1.02 }}
                      whileActive={{ scale: 0.98 }}
                      onClick={requestPromotion}
                      disabled={isHospitalized}
                      className={`px-4 py-2 text-[9px] font-black uppercase tracking-widest rounded-lg transition-all flex items-center gap-2 ${isHospitalized ? 'bg-white/5 text-slate-600 cursor-not-allowed' : 'bg-amber-500 hover:bg-amber-400 text-black shadow-lg shadow-amber-500/20'}`}
                    >
                      <Award className="w-3.5 h-3.5" />
                      Thăng chức ngay
                    </motion.button>
                  )}
                </div>

                {/* Missing Requirements List */}
                {(() => {
                  const nextJob = JOBS.find(j => j.id === life.currentJob!.nextJobId);
                  if (!nextJob) return null;

                  const missing = [];
                  if (nextJob.requiredSkill && !life.skills.includes(nextJob.requiredSkill)) {
                    missing.push(`Kỹ năng: ${SKILLS.find(s => s.id === nextJob.requiredSkill)?.name}`);
                  }
                  if (nextJob.requiredLifestyle) {
                    if (nextJob.requiredLifestyle.food && life.lifestyle.foodLevel < nextJob.requiredLifestyle.food) {
                      missing.push(`Ăn uống: ${FOOD_LEVELS[nextJob.requiredLifestyle.food].name}`);
                    }
                    if (nextJob.requiredLifestyle.rent && life.lifestyle.rentLevel < nextJob.requiredLifestyle.rent) {
                      missing.push(`Chỗ ở: ${RENT_LEVELS[nextJob.requiredLifestyle.rent].name}`);
                    }
                    if (nextJob.requiredLifestyle.transport && life.lifestyle.transportLevel < nextJob.requiredLifestyle.transport) {
                      missing.push(`Di chuyển: ${TRANSPORT_LEVELS[nextJob.requiredLifestyle.transport].name}`);
                    }
                  }
                  if (nextJob.requiredEducation && EDU_RANKS[life.education] < EDU_RANKS[nextJob.requiredEducation]) {
                    missing.push(`Bằng cấp: ${nextJob.requiredEducation === 'PHD' ? 'Tiến sĩ' : 'Đại học'}`);
                  }
                  if (nextJob.requiredAssetTypes) {
                    nextJob.requiredAssetTypes.forEach(type => {
                      if (!life.assets.some(a => a.type === type)) {
                        const label = type.startsWith('Apparel_Formal') ? 'Âu phục cao cấp' : 
                                      type.startsWith('Vehicle_Car') ? 'Xe ô tô' :
                                      type === 'House' ? 'Sở hữu nhà' : type;
                        missing.push(`Cần có: ${label}`);
                      }
                    });
                  }

                  if (missing.length === 0) return null;

                  return (
                    <div className="pt-2 border-t border-white/5 relative z-10">
                      <p className="text-[8px] text-slate-500 font-bold uppercase tracking-widest mb-1.5 opacity-60">Yêu cầu vị trí kế tiếp:</p>
                      <div className="flex flex-wrap gap-2">
                        {missing.map((m, i) => (
                          <span key={i} className="text-[8px] px-2 py-0.5 bg-red-500/10 text-red-400 rounded-md border border-red-500/10 font-bold">
                            {m}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })()}
              </motion.div>
            )}
          </div>
        ) : (
          <div className="bg-zinc-900/40 backdrop-blur-xl border border-white/5 p-4 rounded-2xl flex items-center gap-4 opacity-50">
            <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center text-slate-600">
              <Briefcase className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base font-black text-slate-500">Chưa có việc làm chính thức</h3>
              <p className="text-[9px] text-slate-600 font-bold uppercase tracking-wider mt-0.5">Hãy ứng tuyển ở thị trường lao động</p>
            </div>
          </div>
        )}

        {/* Freelance Job Status */}
        {life.currentPartTime ? (
          <div className="bg-zinc-900/40 backdrop-blur-xl border border-emerald-500/20 p-3 sm:p-4 rounded-2xl shadow-xl flex items-center gap-3 sm:gap-4 group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 blur-[50px] rounded-full -mr-16 -mt-16 group-hover:bg-emerald-500/10 transition-all" />
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-400 flex-shrink-0 relative z-10">
              <Zap className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div className="flex-1 min-w-0 relative z-10">
              <h3 className="text-base sm:text-lg font-black text-white truncate leading-tight">{life.currentPartTime.name}</h3>
              <p className="text-[9px] text-emerald-500/80 font-bold uppercase tracking-wider mt-0.5">
                Freelance • Còn {Math.max(0, life.currentPartTime.duration - (life.time - (life.currentPartTime.startTime || 0) - (life.currentPartTime.pausedDays || 0)))} ngày
              </p>
            </div>
            <div className="text-right flex flex-col items-end flex-shrink-0 relative z-10 px-1 sm:px-2">
              <span className="text-[8px] text-slate-500 font-black uppercase mb-0.5 tracking-tighter">Thu nhập</span>
              <span className="text-base font-black text-emerald-400 font-mono">{life.currentPartTime.salary.toLocaleString()}đ</span>
            </div>
            <button
              onClick={quitFreelance}
              disabled={isHospitalized}
              className={`p-3 rounded-xl transition-all relative z-10 ${isHospitalized ? 'bg-white/5 text-slate-600 cursor-not-allowed' : 'bg-white/5 hover:bg-white/10 text-slate-400'}`}
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="bg-zinc-900/40 backdrop-blur-xl border border-white/5 p-4 rounded-2xl flex items-center gap-4 opacity-50">
            <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center text-slate-600">
              <Zap className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base font-black text-slate-500">Không có việc Freelance</h3>
              <p className="text-[9px] text-slate-600 font-bold uppercase tracking-wider mt-0.5">Tìm việc tự do ở mục phía dưới</p>
            </div>
          </div>
        )}
      </div>
      {/* Pending Application Progress */}
      {life.pendingJobApplication && (
        <div className="bg-zinc-900/40 backdrop-blur-xl border border-white/10 p-4 sm:p-8 rounded-2xl sm:rounded-[32px] shadow-2xl">
          <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-400 relative">
              <Clock className="w-5 h-5 sm:w-6 sm:h-6" />
              <div className="absolute -top-1 -right-1 w-2 h-2 sm:w-3 sm:h-3 bg-blue-500 rounded-full animate-ping" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-black text-white tracking-tight">Hồ sơ đang xử lý</h3>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-0.5">Ứng tuyển tại {life.pendingJobApplication ? (JOBS.find(j => j.id === life.pendingJobApplication?.jobId)?.name || 'N/A') : ''}</p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex justify-between items-end">
              <div className="text-[10px] text-blue-400 font-black uppercase tracking-widest">Trạng thái hiện tại</div>
              <div className="text-sm font-black text-white uppercase">
                {life.pendingJobApplication.status === 'pending' ? 'Đang xét duyệt hồ sơ' :
                  life.pendingJobApplication.status === 'interview_ready' ? 'Đã có lịch phỏng vấn' :
                    life.pendingJobApplication.status === 'accepted' ? 'Đã được nhận việc' : 'Bị từ chối'}
              </div>
            </div>
            <div className="bg-white/5 h-2 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]"
                initial={{ width: 0 }}
                animate={{
                  width: life.pendingJobApplication.status === 'pending' ? '40%' :
                    life.pendingJobApplication.status === 'interview_ready' ? '70%' : '100%'
                }}
              />
            </div>

            <div className="flex gap-3">
              {life.pendingJobApplication.status === 'interview_ready' && (
                <button disabled={isHospitalized} onClick={startInterview} className={`flex-1 py-4 text-white text-[10px] font-black uppercase tracking-widest rounded-2xl transition-all ${isHospitalized ? 'bg-white/5 text-slate-600 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-500 shadow-xl shadow-blue-500/20 active:scale-95'}`}>Tham gia phỏng vấn</button>
              )}
              {life.pendingJobApplication.status === 'rejected' && (
                <button disabled={isHospitalized} onClick={retakeJobInterview} className={`flex-1 py-4 text-white text-[10px] font-black uppercase tracking-widest rounded-2xl transition-all ${isHospitalized ? 'bg-white/5 text-slate-600 cursor-not-allowed' : 'bg-zinc-800 hover:bg-zinc-700 active:scale-95'}`}>Thi lại phỏng vấn ({RETAKE_FEE.toLocaleString()}đ)</button>
              )}
              <button onClick={dismissJobApplication} className="px-6 py-4 bg-white/5 hover:bg-white/10 text-slate-500 text-[10px] font-black uppercase tracking-widest rounded-2xl transition-all">Hủy đơn</button>
            </div>
          </div>
        </div>
      )}

      {/* Freelance Section */}
      <div className="space-y-4">
        <button
          onClick={() => setExpandedCareerSection(expandedCareerSection === 'freelance' ? 'none' : 'freelance')}
          className={`w-full p-4 sm:p-6 rounded-2xl sm:rounded-[32px] border transition-all flex items-center justify-between group ${expandedCareerSection === 'freelance' ? 'bg-emerald-500/10 border-emerald-500/30 backdrop-blur-md' : 'bg-zinc-900/40 backdrop-blur-xl border-white/5 hover:border-white/20 hover:bg-zinc-900/60'}`}
        >
          <div className="flex items-center gap-3 sm:gap-4">
            <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center transition-all ${expandedCareerSection === 'freelance' ? 'bg-emerald-500 text-white' : 'bg-white/5 text-slate-500'}`}>
              <Zap className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div className="text-left">
              <h3 className="text-lg sm:text-xl font-black text-white tracking-tight">Việc làm Freelance</h3>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Việc làm tự do ngắn hạn</span>
                <span className="px-1.5 py-0.5 bg-emerald-500/20 text-emerald-400 text-[9px] font-black rounded-lg">{life.availablePartTimeJobs.length}</span>
              </div>
            </div>
          </div>
          <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${expandedCareerSection === 'freelance' ? 'bg-emerald-500/20 text-emerald-400 rotate-180' : 'bg-white/5 text-slate-700'}`}>
            <ArrowUpDown className="w-4 h-4" />
          </div>
        </button>

        <AnimatePresence>
          {expandedCareerSection === 'freelance' && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="space-y-6 pt-2 pb-6">
                <div className="flex items-center justify-between px-2">
                  <div className="flex items-center gap-4">
                      <button
                        onClick={() => {
                          if (!life.skills.includes('time_management')) {
                            showNotification("Bạn cần hoàn thành khóa học 'Quản lý thời gian & Tự động hóa' trong Thư viện để mở khóa tính năng này!");
                            return;
                          }
                          setLife(prev => ({ ...prev, autoFreelance: !prev.autoFreelance }));
                        }}
                        className={`flex items-center gap-3 px-5 py-3 rounded-2xl border transition-all ${life.autoFreelance ? 'bg-emerald-500 border-emerald-500 text-white shadow-lg shadow-emerald-500/20' : life.skills.includes('time_management') ? 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10' : 'bg-zinc-800/50 border-white/5 text-slate-600 cursor-not-allowed'}`}
                      >
                        <div className={`w-2 h-2 rounded-full ${life.autoFreelance ? 'bg-white animate-pulse' : 'bg-slate-600'}`} />
                        <span className="text-[10px] font-black uppercase tracking-widest">Auto Freelance</span>
                        {!life.skills.includes('time_management') && <Sparkles className="w-3 h-3 text-blue-400 ml-1" />}
                      </button>
                    {life.skills.includes('time_management') && (
                      <div className="text-[9px] text-emerald-500 font-bold uppercase tracking-tight">Cài đặt: Cao nhất</div>
                    )}
                  </div>
                  <div className="flex flex-col items-end gap-1.5">
                    <button
                      onClick={refreshFreelanceMarket}
                      disabled={isHospitalized}
                      className={`flex items-center gap-2 text-[10px] font-black transition-colors group ${isHospitalized ? 'text-slate-700 cursor-not-allowed' : 'text-slate-500 hover:text-white'}`}
                    >
                      <RotateCcw className="w-3.5 h-3.5 group-hover:rotate-180 transition-transform duration-500" />
                      MÔI GIỚI ({BROKER_FEE.toLocaleString()}đ)
                    </button>
                    <div className="flex items-center gap-2 justify-end opacity-70" title="Tiến độ làm mới danh sách tự động">
                      <div className="text-[7px] font-black text-slate-500 uppercase tracking-widest">Tự động Reset</div>
                      <div className="w-16 h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500 rounded-full transition-all duration-1000 ease-linear" style={{ width: `${(life.time % (90 + (life.lifestyle.foodLevel * 15))) / (90 + (life.lifestyle.foodLevel * 15)) * 100}%` }} />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 px-2">
                  <div className="flex items-center gap-1.5 bg-white/[0.03] backdrop-blur-md p-1 rounded-xl border border-white/5 shadow-md">
                    <button
                      onClick={() => setFreelanceSort('default')}
                      className={`px-4 py-2 rounded-lg text-[9px] font-black uppercase tracking-wider transition-all ${freelanceSort === 'default' ? 'bg-emerald-500 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
                    >
                      Mặc định
                    </button>
                    <button
                      onClick={() => setFreelanceSort('salary')}
                      className={`px-4 py-2 rounded-lg text-[9px] font-black uppercase tracking-wider transition-all ${freelanceSort === 'salary' ? 'bg-emerald-500 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
                    >
                      Lương cao
                    </button>
                  </div>

                  <button
                    onClick={() => setShowOnlyQualified(!showOnlyQualified)}
                    className={`px-4 py-3 rounded-xl border text-[9px] font-black uppercase tracking-widest transition-all ${showOnlyQualified ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'bg-white/5 border-white/10 text-slate-500'}`}
                  >
                    {showOnlyQualified ? 'Đang lọc: Đủ điều kiện' : 'Hiện tất cả'}
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {sortedFreelanceJobs.map((job) => {
                    const hasSkill = !job.requiredSkill || life.skills.includes(job.requiredSkill);
                    const hasAssets = !job.requiredAssetTypes || job.requiredAssetTypes.every(type => life.assets.some(a => a.type === type));
                    const isQualified = hasSkill && hasAssets;
                    const hasEnergy = life.energy >= FREELANCE_ENERGY_COST;

                    return (
                      <div
                        key={job.id}
                        className={`group card-compact p-3 sm:p-5 rounded-2xl border transition-all ${isQualified ? 'bg-white/[0.03] backdrop-blur-md border-white/5 hover:border-emerald-500/40 hover:bg-white/[0.05] shadow-lg hover:shadow-emerald-500/10' : 'bg-black/20 border-white/[0.01] opacity-60'}`}
                      >
                        <div className="flex justify-between items-start mb-2.5 sm:mb-4">
                          <h4 className="text-sm sm:text-base font-black text-white group-hover:text-emerald-400 transition-colors truncate pr-2">{job.name}</h4>
                          <div className="text-right shrink-0">
                            <div className="text-xs sm:text-sm font-black text-emerald-400 font-mono">{job.salary.toLocaleString()}đ</div>
                            <div className="text-[7px] sm:text-[8px] text-slate-600 font-bold uppercase tracking-tighter">Tổng thù lao</div>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-1.5 mb-3 sm:mb-4">
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white/5 border border-white/5 text-[9px] font-medium text-slate-300">
                            <Clock className="w-3 h-3 text-slate-500" />
                            {job.duration} ngày
                          </span>
                          {job.requiredSkill && (
                            <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded border text-[9px] font-medium ${hasSkill ? 'bg-emerald-500/5 border-emerald-500/10 text-emerald-400' : 'bg-red-500/5 border-red-500/10 text-red-400'}`}>
                              <Award className="w-3 h-3" />
                              {SKILLS.find(s => s.id === job.requiredSkill)?.name}
                            </span>
                          )}
                          {job.requiredAssetTypes && job.requiredAssetTypes.map(type => {
                            const hasAsset = life.assets.some(a => a.type === type);
                            const label = type.startsWith('Apparel_Worker') ? 'Đồ bảo hộ' :
                                          type.startsWith('Apparel_Office') ? 'Trang phục công sở' :
                                          type.startsWith('Apparel_Formal') ? 'Âu phục cao cấp' :
                                          type.startsWith('Apparel_Basic') ? 'Trang phục tự do' :
                                          type.startsWith('Vehicle_Motorbike') ? 'Xe máy' :
                                          type.startsWith('Vehicle_Car') ? 'Xe ô tô' :
                                          type.startsWith('Vehicle_Truck') ? 'Xe tải' :
                                          type === 'House' ? 'Sở hữu nhà' : type;
                            const IconComponent = type.startsWith('Apparel') ? Shirt : type.startsWith('Vehicle') ? CarIcon : Home;
                            return (
                              <span key={type} className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded border text-[9px] font-medium ${hasAsset ? 'bg-emerald-500/5 border-emerald-500/10 text-emerald-400' : 'bg-red-500/5 border-red-500/10 text-red-400'}`}>
                                <IconComponent className="w-3 h-3" />
                                {label}
                              </span>
                            );
                          })}
                        </div>

                        <button
                          disabled={isHospitalized || !isQualified || life.currentPartTime !== null}
                          onClick={() => applyFreelance(job)}
                          className={`w-full py-2.5 rounded-xl text-[9px] sm:text-[10px] font-black uppercase tracking-widest transition-all ${!isHospitalized && isQualified && hasEnergy && life.currentPartTime === null
                            ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/10 hover:scale-[1.02] active:scale-95'
                            : 'bg-white/5 text-slate-600 cursor-not-allowed'
                            }`}
                        >
                          {life.currentPartTime !== null ? 'Đang có việc' : !isQualified ? 'Chưa đủ trình độ' : !hasEnergy ? 'Quá mệt' : 'Nhận việc ngay'}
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

      {/* Market Section */}
      <div className="space-y-4">
        <button
          onClick={() => setExpandedCareerSection(expandedCareerSection === 'main' ? 'none' : 'main')}
          className={`w-full p-4 sm:p-6 rounded-2xl sm:rounded-[32px] border transition-all flex items-center justify-between group ${expandedCareerSection === 'main' ? 'bg-blue-500/10 border-blue-500/30 backdrop-blur-md' : 'bg-zinc-900/40 backdrop-blur-xl border-white/5 hover:border-white/20 hover:bg-zinc-900/60'}`}
        >
          <div className="flex items-center gap-3 sm:gap-4">
            <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center transition-all ${expandedCareerSection === 'main' ? 'bg-blue-500 text-white' : 'bg-white/5 text-slate-500'}`}>
              <Building2 className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div className="text-left">
              <h3 className="text-lg sm:text-xl font-black text-white tracking-tight">Thị trường Lao động</h3>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Việc làm chính quy</span>
                <span className="px-1.5 py-0.5 bg-blue-500/20 text-blue-400 text-[9px] font-black rounded-lg">{sortedJobs.length}</span>
              </div>
            </div>
          </div>
          <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${expandedCareerSection === 'main' ? 'bg-blue-500/20 text-blue-400 rotate-180' : 'bg-white/5 text-slate-700'}`}>
            <ArrowUpDown className="w-4 h-4" />
          </div>
        </button>

        <AnimatePresence>
          {expandedCareerSection === 'main' && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="space-y-6 pt-2 pb-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-2">
                  <div className="flex overflow-x-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 gap-2 no-scrollbar flex-nowrap">
                    {(['All', 'JuniorHigh', 'Highschool', 'Vocational', 'University', 'PHD'] as const).map(edu => (
                      <button
                        key={edu}
                        onClick={() => setJobEduFilter(edu)}
                        className={`px-3.5 py-2.5 sm:px-4 sm:py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all shrink-0 ${jobEduFilter === edu ? 'bg-blue-500 text-white' : 'bg-white/5 text-slate-500 hover:bg-white/10'}`}
                      >
                        {edu === 'All' ? 'Tất cả' :
                          edu === 'JuniorHigh' ? 'Cấp 2' :
                            edu === 'Highschool' ? 'Cấp 3' :
                              edu === 'Vocational' ? 'Trung cấp' :
                                edu === 'University' ? 'Đại học' : 'Tiến sĩ'}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-1 bg-white/5 p-1 rounded-xl border border-white/5 self-start sm:self-auto shrink-0">
                    {(['salary', 'education', 'fee'] as const).map(sort => (
                      <button
                        key={sort}
                        onClick={() => setJobSort(sort)}
                        className={`px-3 py-1.5 rounded-lg text-[8px] font-black uppercase tracking-tighter transition-all ${jobSort === sort ? 'bg-zinc-800 text-blue-400 shadow-sm' : 'text-slate-500 hover:text-slate-300'}`}
                      >
                        {sort === 'salary' ? 'Lương cao' : sort === 'education' ? 'Học vấn' : 'Lệ phí'}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {sortedJobs.map((job) => {
                    const isEduQualified = EDU_RANKS[life.education] >= EDU_RANKS[job.requiredEducation];
                    const hasSkill = !job.requiredSkill || life.skills.includes(job.requiredSkill);
                    const hasAssets = !job.requiredAssetTypes || job.requiredAssetTypes.every(type => life.assets.some(a => a.type === type));
                    const isFoodQualified = !job.requiredLifestyle?.food || life.lifestyle.foodLevel >= job.requiredLifestyle.food;
                    const isRentQualified = !job.requiredLifestyle?.rent || life.lifestyle.rentLevel >= job.requiredLifestyle.rent;
                    const isTransQualified = !job.requiredLifestyle?.transport || life.lifestyle.transportLevel >= job.requiredLifestyle.transport;
                    const isFullyQualified = isEduQualified && hasSkill && hasAssets && isFoodQualified && isRentQualified && isTransQualified;

                    return (
                      <div
                        key={job.id}
                        className={`group card-compact p-3 sm:p-5 rounded-2xl border transition-all ${isFullyQualified ? 'bg-white/[0.03] backdrop-blur-md border-white/5 hover:border-blue-500/40 hover:bg-white/[0.05] shadow-lg hover:shadow-blue-500/10' : 'bg-black/20 border-white/[0.02] opacity-60'}`}
                      >
                        <div className="flex justify-between items-start mb-2.5 sm:mb-4">
                          <div>
                            <h4 className="text-sm sm:text-base font-black text-white group-hover:text-blue-400 transition-colors truncate max-w-[160px] sm:max-w-none">{job.name}</h4>
                            <p className="text-[8px] sm:text-[9px] text-slate-500 font-bold uppercase tracking-widest mt-0.5">{job.company}</p>
                          </div>
                          <div className="text-right shrink-0">
                            <div className="text-xs sm:text-sm font-black text-emerald-400 font-mono">{job.salary.toLocaleString()}đ</div>
                            <div className="text-[7px] sm:text-[8px] text-slate-600 font-bold uppercase tracking-tighter">Lương/ngày</div>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-1.5 mb-3 sm:mb-4">
                          <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded border text-[9px] font-medium ${isEduQualified ? 'bg-emerald-500/5 border-emerald-500/10 text-emerald-400' : 'bg-red-500/5 border-red-500/10 text-red-400'}`}>
                            <GraduationCap className="w-3 h-3" />
                            Yêu cầu: {job.requiredEducation === 'JuniorHigh' ? 'Cấp 2' : job.requiredEducation === 'Highschool' ? 'Cấp 3' : job.requiredEducation === 'Vocational' ? 'Trung cấp' : job.requiredEducation === 'University' ? 'Đại học' : 'Tiến sĩ'}
                          </span>
                          {job.requiredSkill && (
                            <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded border text-[9px] font-medium ${hasSkill ? 'bg-emerald-500/5 border-emerald-500/10 text-emerald-400' : 'bg-red-500/5 border-red-500/10 text-red-400'}`}>
                              <Award className="w-3 h-3" />
                              {SKILLS.find(s => s.id === job.requiredSkill)?.name}
                            </span>
                          )}
                          {job.requiredAssetTypes && job.requiredAssetTypes.map(type => {
                            const hasAsset = life.assets.some(a => a.type === type);
                            const label = type.startsWith('Apparel_Worker') ? 'Đồ bảo hộ' :
                                          type.startsWith('Apparel_Office') ? 'Trang phục công sở' :
                                          type.startsWith('Apparel_Formal') ? 'Âu phục cao cấp' :
                                          type.startsWith('Apparel_Basic') ? 'Trang phục tự do' :
                                          type.startsWith('Vehicle_Motorbike') ? 'Xe máy' :
                                          type.startsWith('Vehicle_Car') ? 'Xe ô tô' :
                                          type.startsWith('Vehicle_Truck') ? 'Xe tải' :
                                          type === 'House' ? 'Sở hữu nhà' : type;
                            const IconComponent = type.startsWith('Apparel') ? Shirt : type.startsWith('Vehicle') ? CarIcon : Home;
                            return (
                              <span key={type} className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded border text-[9px] font-medium ${hasAsset ? 'bg-emerald-500/5 border-emerald-500/10 text-emerald-400' : 'bg-red-500/5 border-red-500/10 text-red-400'}`}>
                                <IconComponent className="w-3 h-3" />
                                {label}
                              </span>
                            );
                          })}
                          {job.applicationFee && (
                            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-white/5 border border-white/5 text-[9px] font-medium text-slate-300">
                              <Wallet className="w-3 h-3 text-slate-500" />
                              Lệ phí: {job.applicationFee.toLocaleString()}đ
                            </span>
                          )}

                          {/* Lifestyle Requirements */}
                          {job.requiredLifestyle?.food && (
                            <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded border text-[9px] font-medium ${life.lifestyle.foodLevel >= job.requiredLifestyle.food ? 'bg-emerald-500/5 border-emerald-500/10 text-emerald-400' : 'bg-red-500/5 border-red-500/10 text-red-400'}`}>
                              <Sparkles className="w-3 h-3" />
                              Ăn uống: {FOOD_LEVELS[job.requiredLifestyle.food].name}
                            </span>
                          )}
                          {job.requiredLifestyle?.rent && (
                            <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded border text-[9px] font-medium ${life.lifestyle.rentLevel >= job.requiredLifestyle.rent ? 'bg-emerald-500/5 border-emerald-500/10 text-emerald-400' : 'bg-red-500/5 border-red-500/10 text-red-400'}`}>
                              <Home className="w-3 h-3" />
                              Chỗ ở: {RENT_LEVELS[job.requiredLifestyle.rent].name}
                            </span>
                          )}
                          {job.requiredLifestyle?.transport && (
                            <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded border text-[9px] font-medium ${life.lifestyle.transportLevel >= job.requiredLifestyle.transport ? 'bg-emerald-500/5 border-emerald-500/10 text-emerald-400' : 'bg-red-500/5 border-red-500/10 text-red-400'}`}>
                              <CarIcon className="w-3 h-3" />
                              Di chuyển: {TRANSPORT_LEVELS[job.requiredLifestyle.transport].name}
                            </span>
                          )}
                        </div>

                        <button
                          disabled={isHospitalized || !isFullyQualified || life.pendingJobApplication !== null || life.currentJob?.id === job.id}
                          onClick={() => applyJob(job)}
                          className={`w-full py-2.5 rounded-xl text-[9px] sm:text-[10px] font-black uppercase tracking-widest transition-all ${!isHospitalized && isFullyQualified
                            ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/10 hover:scale-[1.02] active:scale-95'
                            : 'bg-white/5 text-slate-600 cursor-not-allowed'
                            }`}
                        >
                          {life.currentJob?.id === job.id ? 'Đang làm việc' : 'Nộp hồ sơ'}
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

export default CareerTab;
