import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Briefcase, Zap, RotateCcw, Clock, Building2, ArrowUpDown, 
  GraduationCap, Award, Wallet, Shirt, Car as CarIcon, Home, Sparkles, ArrowLeft 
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

  const renderFreelancePanel = () => {
    return (
      <div className="space-y-4">
        {/* Top actions/auto freelance */}
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                if (!life.skills.includes('time_management')) {
                  showNotification("Bạn cần hoàn thành khóa học 'Quản lý thời gian & Tự động hóa' trong Thư viện để mở khóa tính năng này!");
                  return;
                }
                setLife(prev => ({ ...prev, autoFreelance: !prev.autoFreelance }));
              }}
              className={`flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl border transition-all ${life.autoFreelance ? 'bg-emerald-500 border-emerald-500 text-white shadow-lg' : life.skills.includes('time_management') ? 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10' : 'bg-zinc-800/50 border-white/5 text-slate-600 cursor-not-allowed'}`}
            >
              <div className={`w-1.5 h-1.5 rounded-full ${life.autoFreelance ? 'bg-white animate-pulse' : 'bg-slate-600'}`} />
              <span className="text-[11px] font-semibold uppercase tracking-wide">Auto Freelance</span>
              {!life.skills.includes('time_management') && <Sparkles className="w-3 h-3 text-blue-400 ml-1 shrink-0" />}
            </button>
          </div>
          
          <div className="flex flex-col items-end gap-1 shrink-0">
            <button
              onClick={refreshFreelanceMarket}
              disabled={isHospitalized}
              className={`flex items-center gap-1 text-[11px] font-semibold transition-colors ${isHospitalized ? 'text-slate-700 cursor-not-allowed' : 'text-slate-400 hover:text-white'}`}
            >
              <RotateCcw className="w-3 h-3 shrink-0" />
              MÔI GIỚI ({BROKER_FEE.toLocaleString()}đ)
            </button>
            <div className="flex items-center gap-1 justify-end opacity-70">
              <div className="text-[10px] font-medium text-slate-400 uppercase tracking-wide">Tự động Reset</div>
              <div className="w-12 h-1 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${(life.time % (90 + (life.lifestyle.foodLevel * 15))) / (90 + (life.lifestyle.foodLevel * 15)) * 100}%` }} />
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-1">
          <div className="flex items-center gap-1 bg-white/[0.02] p-1 rounded-xl border border-white/5 shadow-sm">
            <button
              onClick={() => setFreelanceSort('default')}
              className={`px-3 py-2.5 rounded-lg text-[11px] font-semibold uppercase tracking-wide transition-all min-h-[40px] ${freelanceSort === 'default' ? 'bg-emerald-500 text-white shadow-sm' : 'text-slate-400 hover:text-slate-300'}`}
            >
              Mặc định
            </button>
            <button
              onClick={() => setFreelanceSort('salary')}
              className={`px-3 py-2.5 rounded-lg text-[11px] font-semibold uppercase tracking-wide transition-all min-h-[40px] ${freelanceSort === 'salary' ? 'bg-emerald-500 text-white shadow-sm' : 'text-slate-400 hover:text-slate-300'}`}
            >
              Lương cao
            </button>
          </div>

          <button
            onClick={() => setShowOnlyQualified(!showOnlyQualified)}
            className={`px-3 py-2 rounded-xl border text-[11px] font-semibold uppercase tracking-wide transition-all min-h-[40px] ${showOnlyQualified ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'bg-white/5 border-white/10 text-slate-400'}`}
          >
            {showOnlyQualified ? 'Đang lọc: Đủ đk' : 'Hiện tất cả'}
          </button>
        </div>

        {/* Contract list */}
        <div className="grid grid-cols-1 gap-2">
          {sortedFreelanceJobs.map((job) => {
            const hasSkill = !job.requiredSkill || life.skills.includes(job.requiredSkill);
            const hasAssets = !job.requiredAssetTypes || job.requiredAssetTypes.every(type => life.assets.some(a => a.type === type));
            const isQualified = hasSkill && hasAssets;
            const hasEnergy = life.energy >= FREELANCE_ENERGY_COST;

            return (
              <div
                key={job.id}
                className={`p-4 rounded-xl border transition-all flex flex-col gap-3 ${isQualified ? 'bg-white/[0.03] border-white/5 hover:border-emerald-500/30 shadow-md' : 'bg-black/20 border-white/[0.01] opacity-60'}`}
              >
                <div className="flex justify-between items-start gap-2">
                  <div className="min-w-0">
                    <h4 className="text-sm font-bold text-white leading-tight truncate">{job.name}</h4>
                    <div className="flex flex-wrap gap-1 mt-1">
                      <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-lg bg-white/5 text-[10px] font-bold text-slate-400 uppercase tracking-wide">
                        <Clock className="w-3 h-3" />
                        {job.duration} ngày
                      </span>
                      {job.requiredSkill && (
                        <span className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-lg border text-[10px] font-medium ${hasSkill ? 'bg-emerald-500/5 border-emerald-500/10 text-emerald-400' : 'bg-red-500/5 border-red-500/10 text-red-400'}`}>
                          {SKILLS.find(s => s.id === job.requiredSkill)?.name}
                        </span>
                      )}
                      {job.requiredAssetTypes && job.requiredAssetTypes.map(type => {
                        const hasAsset = life.assets.some(a => a.type === type);
                        const label = type.startsWith('Apparel_Worker') ? 'Đồ bảo hộ' :
                                      type.startsWith('Apparel_Office') ? 'Đồ công sở' :
                                      type.startsWith('Apparel_Formal') ? 'Âu phục' :
                                      type.startsWith('Vehicle_Motorbike') ? 'Xe máy' :
                                      type.startsWith('Vehicle_Car') ? 'Xe ô tô' :
                                      type.startsWith('Vehicle_Truck') ? 'Xe tải' :
                                      type === 'House' ? 'Có nhà' : type;
                        return (
                          <span key={type} className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-lg border text-[10px] font-medium ${hasAsset ? 'bg-emerald-500/5 border-emerald-500/10 text-emerald-400' : 'bg-red-500/5 border-red-500/10 text-red-400'}`}>
                            {label}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="block text-[10px] text-slate-400 font-medium uppercase tracking-wide">Thù lao</span>
                    <span className="text-sm font-bold text-emerald-400 font-mono">{job.salary.toLocaleString()}đ</span>
                  </div>
                </div>

                <button
                  disabled={isHospitalized || !isQualified || life.currentPartTime !== null}
                  onClick={() => applyFreelance(job)}
                  className={`w-full py-2.5 rounded-xl text-[11px] font-bold uppercase tracking-wide transition-all min-h-[44px] ${!isHospitalized && isQualified && hasEnergy && life.currentPartTime === null
                    ? 'bg-emerald-500 text-white shadow shadow-emerald-500/10 active:scale-[0.98]'
                    : 'bg-white/5 text-slate-600 cursor-not-allowed'
                    }`}
                >
                  {life.currentPartTime !== null ? 'Đang có việc' : !isQualified ? 'Thiếu trình độ/vật phẩm' : !hasEnergy ? 'Quá mệt' : 'Nhận việc'}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderMainJobPanel = () => {
    return (
      <div className="space-y-4">
        {/* Filters */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-1">
          <div className="flex overflow-x-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 gap-1.5 no-scrollbar flex-nowrap shrink-0">
            {(['All', 'JuniorHigh', 'Highschool', 'Vocational', 'University', 'PHD'] as const).map(edu => (
              <button
                key={edu}
                onClick={() => setJobEduFilter(edu)}
                className={`px-3 py-2 rounded-xl text-[10px] font-semibold uppercase tracking-wide transition-all shrink-0 min-h-[36px] ${jobEduFilter === edu ? 'bg-blue-500 text-white' : 'bg-white/5 text-slate-400 hover:bg-white/10'}`}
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
                className={`px-3 py-2 rounded-lg text-[10px] font-semibold uppercase tracking-wide transition-all min-h-[36px] ${jobSort === sort ? 'bg-zinc-800 text-blue-400 shadow-sm' : 'text-slate-400 hover:text-slate-300'}`}
              >
                {sort === 'salary' ? 'Lương cao' : sort === 'education' ? 'Học vấn' : 'Lệ phí'}
              </button>
            ))}
          </div>
        </div>

        {/* Regular Jobs List */}
        <div className="grid grid-cols-1 gap-2">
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
                className={`p-4 rounded-xl border transition-all flex flex-col gap-3 ${isFullyQualified ? 'bg-white/[0.03] border-white/5 hover:border-blue-500/30 shadow-md' : 'bg-black/20 border-white/[0.01] opacity-60'}`}
              >
                <div className="flex justify-between items-start gap-2">
                  <div className="min-w-0">
                    <h4 className="text-sm font-bold text-white leading-tight truncate">{job.name}</h4>
                    <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wide mt-0.5">{job.company}</p>
                    
                    <div className="flex flex-wrap gap-1 mt-1.5">
                      <span className={`inline-flex items-center gap-0.5 px-1 py-0.25 rounded border text-[7px] font-bold ${isEduQualified ? 'bg-emerald-500/5 border-emerald-500/10 text-emerald-400' : 'bg-red-500/5 border-red-500/10 text-red-400'}`}>
                        Cần: {job.requiredEducation === 'JuniorHigh' ? 'Cấp 2' : job.requiredEducation === 'Highschool' ? 'Cấp 3' : job.requiredEducation === 'Vocational' ? 'Trung cấp' : job.requiredEducation === 'University' ? 'Đại học' : 'Tiến sĩ'}
                      </span>
                      {job.requiredSkill && (
                        <span className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-lg border text-[10px] font-medium ${hasSkill ? 'bg-emerald-500/5 border-emerald-500/10 text-emerald-400' : 'bg-red-500/5 border-red-500/10 text-red-400'}`}>
                          {SKILLS.find(s => s.id === job.requiredSkill)?.name}
                        </span>
                      )}
                      {job.requiredAssetTypes && job.requiredAssetTypes.map(type => {
                        const hasAsset = life.assets.some(a => a.type === type);
                        const label = type.startsWith('Apparel_Worker') ? 'Đồ bảo hộ' :
                                      type.startsWith('Apparel_Office') ? 'Đồ công sở' :
                                      type.startsWith('Apparel_Formal') ? 'Âu phục' :
                                      type.startsWith('Vehicle_Motorbike') ? 'Xe máy' :
                                      type.startsWith('Vehicle_Car') ? 'Xe ô tô' :
                                      type.startsWith('Vehicle_Truck') ? 'Xe tải' :
                                      type === 'House' ? 'Có nhà' : type;
                        return (
                          <span key={type} className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-lg border text-[10px] font-medium ${hasAsset ? 'bg-emerald-500/5 border-emerald-500/10 text-emerald-400' : 'bg-red-500/5 border-red-500/10 text-red-400'}`}>
                            {label}
                          </span>
                        );
                      })}
                      {job.applicationFee && (
                        <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-lg bg-white/5 border border-white/5 text-[10px] font-bold text-slate-300">
                          Phí: {job.applicationFee.toLocaleString()}đ
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="block text-[10px] text-slate-400 font-medium uppercase tracking-wide">Lương/ngày</span>
                    <span className="text-sm font-bold text-emerald-400 font-mono">{job.salary.toLocaleString()}đ</span>
                  </div>
                </div>

                <button
                  disabled={isHospitalized || !isFullyQualified || life.pendingJobApplication !== null || life.currentJob?.id === job.id}
                  onClick={() => applyJob(job)}
                  className={`w-full py-2.5 rounded-xl text-[11px] font-bold uppercase tracking-wide transition-all min-h-[44px] ${!isHospitalized && isFullyQualified
                    ? 'bg-blue-500 text-white shadow shadow-blue-500/10 active:scale-[0.98]'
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
    );
  };

  return (
    <motion.div
      key="career"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-4 pb-10"
    >
      {/* Unified Employment & Status dashboard */}
      <div className="space-y-2">
        {/* Unified Main Job status + Promotion progress */}
        {life.currentJob ? (
          <div className="border border-blue-500/20 p-4 rounded-2xl shadow space-y-3 relative overflow-hidden group bg-zinc-950/40">
            {/* Background image */}
            <div className="absolute inset-0 z-0 pointer-events-none">
              <img
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=92"
                alt=""
                className="w-full h-full object-cover opacity-40 group-hover:scale-102 transition-transform duration-700 ease-out"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/95 via-zinc-950/60 to-zinc-950/20" />
            </div>
            
            <div className="flex items-center justify-between gap-3 relative z-10">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 bg-blue-500/10 rounded-lg flex items-center justify-center text-blue-400 shrink-0">
                  <Briefcase className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-white truncate leading-snug text-shadow-premium">{life.currentJob.name}</h3>
                  <p className="text-[10px] text-blue-300 font-medium uppercase tracking-wide mt-0.5 text-shadow-subtle">
                    {life.currentJob.company} • {life.jobExperience[life.currentJob.id] || 0} ngày
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-2 shrink-0">
                <div className="text-right">
                  <span className="block text-[10px] text-slate-400 font-medium uppercase tracking-wide">Thu nhập/ngày</span>
                  <span className="text-sm font-bold text-emerald-400 font-mono leading-none">{dailyStats.jobGross.toLocaleString()}đ</span>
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
                  className="w-9 h-9 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-500 flex items-center justify-center transition-all touch-target shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {life.currentJob.nextJobId && (
              <div className="pt-2 border-t border-white/5 space-y-1.5 relative z-10">
                <div className="flex justify-between items-center text-[10px] font-medium">
                  <div className="flex items-center gap-1 text-amber-400">
                    <Sparkles className="w-3 h-3 animate-pulse" />
                    <span className="uppercase tracking-wider">Tiến độ thăng chức</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-amber-400 font-mono font-black">{Math.floor(life.jobProgress || 0)}%</span>
                    {life.jobProgress >= 100 && (
                      <button
                        onClick={requestPromotion}
                        disabled={isHospitalized}
                        className={`px-2 py-0.5 bg-amber-500 hover:bg-amber-400 text-black text-[10px] font-bold uppercase rounded transition-all ${isHospitalized ? 'opacity-40 cursor-not-allowed' : ''}`}
                      >
                        Thăng chức
                      </button>
                    )}
                  </div>
                </div>

                <div className="bg-white/5 h-1.5 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-amber-500 to-yellow-400 shadow-sm"
                    style={{ width: `${Math.min(100, life.jobProgress || 0)}%` }}
                  />
                </div>

                {(() => {
                  const nextJob = JOBS.find(j => j.id === life.currentJob!.nextJobId);
                  if (!nextJob) return null;

                  const missing = [];
                  if (nextJob.requiredSkill && !life.skills.includes(nextJob.requiredSkill)) {
                    missing.push(`Kỹ năng: ${SKILLS.find(s => s.id === nextJob.requiredSkill)?.name}`);
                  }
                  if (nextJob.requiredLifestyle) {
                    if (nextJob.requiredLifestyle.food && life.lifestyle.foodLevel < nextJob.requiredLifestyle.food) {
                      missing.push(`Ăn: ${FOOD_LEVELS[nextJob.requiredLifestyle.food].name}`);
                    }
                    if (nextJob.requiredLifestyle.rent && life.lifestyle.rentLevel < nextJob.requiredLifestyle.rent) {
                      missing.push(`Nhà: ${RENT_LEVELS[nextJob.requiredLifestyle.rent].name}`);
                    }
                    if (nextJob.requiredLifestyle.transport && life.lifestyle.transportLevel < nextJob.requiredLifestyle.transport) {
                      missing.push(`Xe: ${TRANSPORT_LEVELS[nextJob.requiredLifestyle.transport].name}`);
                    }
                  }
                  if (nextJob.requiredEducation && EDU_RANKS[life.education] < EDU_RANKS[nextJob.requiredEducation]) {
                    missing.push(`Bằng cấp`);
                  }
                  if (nextJob.requiredAssetTypes) {
                    nextJob.requiredAssetTypes.forEach(type => {
                      if (!life.assets.some(a => a.type === type)) {
                        const label = type.startsWith('Apparel_Formal') ? 'Âu phục' : 
                                      type.startsWith('Vehicle_Car') ? 'Xe ô tô' :
                                      type === 'House' ? 'Nhà riêng' : 'Công cụ';
                        missing.push(`Cần ${label}`);
                      }
                    });
                  }

                  if (missing.length === 0) return null;

                  return (
                    <div className="flex flex-wrap gap-1 items-center pt-0.5">
                       <span className="text-[10px] text-slate-400 font-medium uppercase tracking-wide mr-0.5">Yêu cầu thiếu:</span>
                      {missing.map((m, i) => (
                        <span key={i} className="text-[10px] px-1.5 py-0.5 bg-red-500/10 text-red-400 rounded-lg border border-red-500/10 font-medium">
                          {m}
                        </span>
                      ))}
                    </div>
                  );
                })()}
              </div>
            )}
          </div>
        ) : (
          <div className="border border-white/5 px-4 py-3 rounded-2xl flex items-center gap-3 relative overflow-hidden group bg-zinc-950/20 opacity-80">
            {/* Background image */}
            <div className="absolute inset-0 z-0 pointer-events-none">
              <img
                src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=92"
                alt=""
                className="w-full h-full object-cover opacity-25 group-hover:scale-102 transition-transform duration-700 ease-out"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/60 to-transparent" />
            </div>

            <div className="w-8 h-8 bg-white/5 rounded-lg flex items-center justify-center text-slate-400 shrink-0 relative z-10">
              <Briefcase className="w-3.5 h-3.5" />
            </div>
            <div className="relative z-10">
              <h3 className="text-xs font-bold text-slate-300 text-shadow-premium">Không có việc chính thức</h3>
              <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wide mt-0.5 text-shadow-subtle">Hãy xem Thị trường Lao động</p>
            </div>
          </div>
        )}

        {/* Freelance Active Job Status */}
        {life.currentPartTime ? (
          <div className="border border-emerald-500/15 p-4 rounded-2xl shadow flex items-center justify-between gap-3 group relative overflow-hidden bg-zinc-950/40">
            {/* Background image */}
            <div className="absolute inset-0 z-0 pointer-events-none">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=600&q=92"
                alt=""
                className="w-full h-full object-cover opacity-40 group-hover:scale-102 transition-transform duration-700 ease-out"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/95 via-zinc-950/60 to-zinc-950/20" />
            </div>

            <div className="flex items-center gap-2.5 min-w-0 relative z-10">
              <div className="w-8 h-8 bg-emerald-500/10 rounded-lg flex items-center justify-center text-emerald-400 shrink-0">
                <Zap className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-bold text-white truncate leading-snug text-shadow-premium">{life.currentPartTime.name}</h3>
                <p className="text-[10px] text-emerald-300 font-medium uppercase tracking-wide mt-0.5 text-shadow-subtle">
                  Freelance • Còn {Math.max(0, life.currentPartTime.duration - (life.time - (life.currentPartTime.startTime || 0) - (life.currentPartTime.pausedDays || 0)))} ngày
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0 relative z-10">
              <div className="text-right">
                <span className="block text-[10px] text-slate-400 font-medium uppercase tracking-wide text-shadow-subtle">Thù lao</span>
                <span className="text-sm font-bold text-emerald-300 font-mono leading-none text-shadow-premium">{life.currentPartTime.salary.toLocaleString()}đ</span>
              </div>
              <button
                onClick={quitFreelance}
                disabled={isHospitalized}
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 flex items-center justify-center transition-all touch-target shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ) : (
          <div className="border border-white/5 px-4 py-3 rounded-2xl flex items-center gap-3 relative overflow-hidden group bg-zinc-950/20 opacity-80">
            {/* Background image */}
            <div className="absolute inset-0 z-0 pointer-events-none">
              <img
                src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=600&q=92"
                alt=""
                className="w-full h-full object-cover opacity-25 group-hover:scale-102 transition-transform duration-700 ease-out"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/60 to-transparent" />
            </div>

            <div className="w-8 h-8 bg-white/5 rounded-lg flex items-center justify-center text-slate-400 shrink-0 relative z-10">
              <Zap className="w-3.5 h-3.5" />
            </div>
            <div className="relative z-10">
              <h3 className="text-xs font-bold text-slate-300 text-shadow-premium">Chưa nhận việc tự do</h3>
              <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wide mt-0.5 text-shadow-subtle">Vào mục Việc làm Freelance phía dưới</p>
            </div>
          </div>
        )}
      </div>

      {/* Pending Application Progress */}
      {life.pendingJobApplication && (
        <div className="bg-zinc-900/30 border border-white/10 p-4 rounded-2xl space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-500/10 rounded-lg flex items-center justify-center text-blue-400 relative shrink-0">
                <Clock className="w-4 h-4" />
                <div className="absolute top-0.5 right-0.5 w-1.5 h-1.5 bg-blue-500 rounded-full animate-ping" />
              </div>
              <div>
                <h3 className="text-xs font-black text-white leading-tight">Hồ sơ ứng tuyển</h3>
                <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wide mt-0.5 truncate max-w-[160px] sm:max-w-none">
                  Vị trí: {JOBS.find(j => j.id === life.pendingJobApplication?.jobId)?.name || 'N/A'}
                </p>
              </div>
            </div>
            <div className="text-[10px] px-1.5 py-0.5 bg-white/5 border border-white/5 text-slate-300 font-semibold rounded uppercase tracking-wide shrink-0">
              {life.pendingJobApplication.status === 'pending' ? 'Đang duyệt' :
                life.pendingJobApplication.status === 'interview_ready' ? 'Phỏng vấn' :
                  life.pendingJobApplication.status === 'accepted' ? 'Được nhận' : 'Trượt'}
            </div>
          </div>

          <div className="space-y-2 pt-1 border-t border-white/5">
            <div className="bg-white/5 h-1.5 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-500"
                style={{
                  width: life.pendingJobApplication.status === 'pending' ? '40%' :
                    life.pendingJobApplication.status === 'interview_ready' ? '70%' : '100%'
                }}
              />
            </div>

            <div className="flex gap-2">
              {life.pendingJobApplication.status === 'interview_ready' && (
                <button
                  disabled={isHospitalized}
                  onClick={startInterview}
                  className={`flex-1 py-1.5 text-white text-[11px] font-semibold uppercase tracking-wide rounded-lg transition-all ${isHospitalized ? 'bg-white/5 text-slate-600 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-500 active:scale-95'}`}
                >
                  Phỏng vấn ngay
                </button>
              )}
              {life.pendingJobApplication.status === 'rejected' && (
                <button
                  disabled={isHospitalized}
                  onClick={retakeJobInterview}
                  className={`flex-1 py-1.5 text-white text-[11px] font-semibold uppercase tracking-wide rounded-lg transition-all ${isHospitalized ? 'bg-white/5 text-slate-600 cursor-not-allowed' : 'bg-zinc-800 hover:bg-zinc-700 active:scale-95'}`}
                >
                  Thi lại ({RETAKE_FEE.toLocaleString()}đ)
                </button>
              )}
              <button
                onClick={dismissJobApplication}
                className="px-3 py-1.5 bg-white/5 hover:bg-white/10 text-slate-400 text-[11px] font-semibold uppercase tracking-wide rounded-lg transition-all"
              >
                Hủy đơn
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Two Grid Actions (Side-by-side) */}
      <div className="grid grid-cols-2 gap-3">
        {/* Freelance Card */}
        <button
          onClick={() => setExpandedCareerSection('freelance')}
          className="p-4 rounded-2xl border border-emerald-500/15 hover:border-emerald-500/35 transition-all text-left flex flex-col justify-between min-h-[100px] group active:scale-[0.98] relative overflow-hidden bg-zinc-950/40"
        >
          {/* Background image */}
          <div className="absolute inset-0 z-0 pointer-events-none">
            <img
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=600&q=92"
              alt=""
              className="w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-700 ease-out"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/50 to-transparent" />
          </div>

          <div className="relative z-10 w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center shadow shadow-emerald-500/10 group-hover:scale-105 transition-transform shrink-0">
            <Zap className="w-4 h-4" />
          </div>
          <div className="relative z-10">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider leading-none text-shadow-premium">Freelance</h4>
            <p className="text-[10px] text-slate-200 mt-1 truncate text-shadow-subtle">
              Có <span className="text-emerald-300 font-black">{life.availablePartTimeJobs.length}</span> hợp đồng
            </p>
          </div>
        </button>

        {/* Labor Market Card */}
        <button
          onClick={() => setExpandedCareerSection('main')}
          className="p-4 rounded-2xl border border-blue-500/15 hover:border-blue-500/35 transition-all text-left flex flex-col justify-between min-h-[100px] group active:scale-[0.98] relative overflow-hidden bg-zinc-950/40"
        >
          {/* Background image */}
          <div className="absolute inset-0 z-0 pointer-events-none">
            <img
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=92"
              alt=""
              className="w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-700 ease-out"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/50 to-transparent" />
          </div>

          <div className="relative z-10 w-7 h-7 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center shadow shadow-blue-500/10 group-hover:scale-105 transition-transform shrink-0">
            <Building2 className="w-4 h-4" />
          </div>
          <div className="relative z-10">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider leading-none text-shadow-premium">Chính quy</h4>
            <p className="text-[10px] text-slate-200 mt-1 truncate text-shadow-subtle">
              Tuyển <span className="text-blue-300 font-black">{sortedJobs.length}</span> vị trí
            </p>
          </div>
        </button>
      </div>

      {/* Slide-Up bottom sheet overlay */}
      <AnimatePresence>
        {expandedCareerSection !== 'none' && (
          <motion.div
            initial={{ y: '100%', opacity: 0.95 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0.95 }}
            transition={{ type: 'tween', ease: 'easeInOut', duration: 0.22 }}
            className="fixed inset-0 z-50 bg-[#050505] flex flex-col overflow-hidden animate-safe"
          >
            {/* Header Overlay */}
            <div className="flex items-center justify-between px-4 pb-3 pt-[calc(12px+env(safe-area-inset-top,0px))] border-b border-white/5 bg-zinc-950/90 sticky top-0 z-10 pt-safe">
              <button
                onClick={() => setExpandedCareerSection('none')}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl hover:bg-white/5 text-slate-300 active:scale-90 transition-all shrink-0"
                aria-label="Quay lại"
              >
                <ArrowLeft className="w-5 h-5" />
                <span className="text-[11px] font-semibold uppercase tracking-wide">Quay lại</span>
              </button>
              <h2 className="text-xs font-black text-white uppercase tracking-wider truncate px-2">
                {expandedCareerSection === 'freelance' ? 'Chợ việc Freelance' : 'Thị trường Lao động'}
              </h2>
              <div className="flex items-center gap-1 px-2.5 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-lg select-none shrink-0">
                <span className="text-[10px] font-mono font-black text-emerald-400">{life.money.toLocaleString()}đ</span>
              </div>
            </div>

            {/* Scrollable sheet body */}
            <div className="flex-1 overflow-y-auto px-4 py-4 pb-[calc(env(safe-area-inset-bottom,0px)+80px)] no-scrollbar">
              {expandedCareerSection === 'freelance' && renderFreelancePanel()}
              {expandedCareerSection === 'main' && renderMainJobPanel()}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default CareerTab;
