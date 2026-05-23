import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Quote, Sparkles, GraduationCap, Zap, Heart, Briefcase, 
  TrendingUp, History 
} from 'lucide-react';
import { useGame } from '../../contexts/GameContext';
import { EDUCATION_LABELS, MAJORS } from '../../constants';
import { formatSemester } from '../../utils/formatters';
import Header from '../layout/Header';

interface OverviewTabProps {
  onOpenWiki?: () => void;
  isWikiOpen?: boolean;
}

const OverviewTab: React.FC<OverviewTabProps> = ({ onOpenWiki, isWikiOpen }) => {
  const { 
    life, dailyStats, takeEducationExam, retakeEducationExam, bribeEducationExam, RETAKE_FEE 
  } = useGame();

  const [subTab, setSubTab] = useState<'dashboard' | 'education'>('dashboard');
  const [isCashflowExpanded, setIsCashflowExpanded] = useState(false);
  const isHospitalized = !!life.hospitalizedUntil && life.time < life.hospitalizedUntil;

  const getMajorName = (majorId?: string) => {
    if (!majorId) return '';
    const allMajors = [...MAJORS.Vocational, ...MAJORS.University, ...MAJORS.PHD];
    return allMajors.find(m => m.id === majorId)?.name || '';
  };

  const age = 15 + Math.floor(life.time / 360);

  return (
    <motion.div
      key="overview"
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      className="space-y-3 sm:space-y-6"
    >
      {!isWikiOpen && <Header onOpenWiki={onOpenWiki} />}
      {/* Motivations Section */}
      {life.motivations && life.motivations.length > 0 && (
        <div className="border border-white/5 p-3 sm:p-6 rounded-2xl relative overflow-hidden group shadow-md bg-zinc-950/40">
          {/* Background image */}
          <div className="absolute inset-0 z-0 pointer-events-none">
            <img
              src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=92"
              alt=""
              className="w-full h-full object-cover opacity-[0.25] group-hover:scale-102 transition-transform duration-700 ease-out"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/60 to-transparent" />
          </div>

          <div className="absolute top-0 right-0 p-3 opacity-5 relative z-10">
            <Quote className="w-10 h-10 text-indigo-400" />
          </div>
          <div className="flex items-center gap-1.5 mb-2 relative z-10">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400 animate-pulse text-shadow-premium" />
            <h3 className="text-[10px] font-black text-indigo-300 uppercase tracking-widest text-shadow-premium">Kim chỉ nam</h3>
          </div>
          {/* Horizontal scrollable on mobile, grid on desktop */}
          <div className="flex sm:grid sm:grid-cols-3 gap-3 overflow-x-auto pb-1 sm:pb-0 scrollbar-hide relative z-10">
            {life.motivations.map((m, i) => (
              <div key={i} className="min-w-[200px] sm:min-w-0 pl-2.5 border-l-2 border-indigo-500/30 flex-shrink-0">
                <p className="text-xs text-slate-300 font-medium leading-relaxed italic">
                  "{m}"
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Sub Tabs Toggle */}
      <div className="flex items-center gap-1 bg-zinc-950 p-1 rounded-xl border border-white/5 w-full sm:w-fit">
        <button
          onClick={() => setSubTab('dashboard')}
          className={`flex-1 sm:flex-none px-4 py-2 text-[10px] font-black uppercase tracking-wider rounded-lg transition-all ${
            subTab === 'dashboard' 
              ? 'bg-white text-black shadow-md' 
              : 'text-slate-400 hover:text-white hover:bg-white/5'
          }`}
          style={{ minHeight: '36px' }}
        >
          Bảng điều khiển
        </button>
        <button
          onClick={() => setSubTab('education')}
          className={`flex-1 sm:flex-none px-4 py-2 text-[10px] font-black uppercase tracking-wider rounded-lg transition-all ${
            subTab === 'education' 
              ? 'bg-white text-black shadow-md' 
              : 'text-slate-400 hover:text-white hover:bg-white/5'
          }`}
          style={{ minHeight: '36px' }}
        >
          Hồ sơ Học vấn
        </button>
      </div>

      {subTab === 'dashboard' ? (
        <>
          {/* Top Stats Overview: Grid layout optimized for mobile */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {/* Cashflow Card (Collapsible on mobile) */}
            <div 
              onClick={() => setIsCashflowExpanded(!isCashflowExpanded)}
              className="col-span-2 sm:col-span-1 border border-white/10 p-3 sm:p-6 rounded-2xl relative overflow-hidden group hover:border-blue-500/30 transition-all cursor-pointer select-none bg-zinc-950/90 backdrop-blur-md shadow-2xl"
            >
              <div className="absolute top-0 right-0 p-2 opacity-5 relative z-10">
                <TrendingUp className="w-10 h-10 text-blue-400" />
              </div>
              <div className="flex justify-between items-center mb-1.5 sm:mb-3 relative z-10">
                <h3 className="text-[10px] font-black text-slate-300 uppercase tracking-wider text-shadow-premium">Tài chính (/ngày)</h3>
                <span className="text-[9px] text-primary-400 font-bold sm:hidden">
                  {isCashflowExpanded ? 'Thu gọn ▲' : 'Chi tiết ▼'}
                </span>
              </div>

              <div className="space-y-1.5">
                {/* Detailed breakdown: Collapsed on mobile by default */}
                <div className={`space-y-1.5 overflow-hidden transition-all duration-300 ${
                  isCashflowExpanded ? 'block' : 'hidden sm:block'
                }`}>
                  <div className="text-[9px] font-black text-emerald-300 uppercase tracking-widest pt-1 text-shadow-premium">▲ Thu nhập</div>
                  {dailyStats.jobGross > 0 && (
                    <div className="flex justify-between items-center pl-1 text-[10px]">
                      <span className="text-slate-200 text-shadow-subtle">Lương chính (Gross)</span>
                      <span className="font-bold text-emerald-300 font-mono text-shadow-subtle">+{dailyStats.jobGross.toLocaleString()}</span>
                    </div>
                  )}
                  {dailyStats.jobTax > 0 && (
                    <div className="flex justify-between items-center pl-1 text-[10px]">
                      <span className="text-red-300 font-bold text-shadow-subtle">Thuế TNCN</span>
                      <span className="font-bold text-red-300 font-mono text-shadow-subtle">-{dailyStats.jobTax.toLocaleString()}</span>
                    </div>
                  )}
                  {dailyStats.ptIncome > 0 && (
                    <div className="flex justify-between items-center pl-1 text-[10px]">
                      <span className="text-slate-200 text-shadow-subtle">Freelance</span>
                      <span className="font-bold text-emerald-300 font-mono text-shadow-subtle">+{dailyStats.ptIncome.toLocaleString()}</span>
                    </div>
                  )}
                  {dailyStats.allowance > 0 && (
                    <div className="flex justify-between items-center pl-1 text-[10px]">
                      <span className="text-slate-200 text-shadow-subtle">Trợ cấp GĐ</span>
                      <span className="font-bold text-emerald-300 font-mono text-shadow-subtle">+{dailyStats.allowance.toLocaleString()}</span>
                    </div>
                  )}
                  <div className="flex justify-between items-center bg-emerald-500/10 px-1.5 py-0.5 rounded text-[10px] border border-emerald-500/20">
                    <span className="font-black text-emerald-300 uppercase text-shadow-premium">Tổng thu</span>
                    <span className="font-bold text-emerald-300 font-mono text-shadow-premium">+{dailyStats.income.toLocaleString()}</span>
                  </div>

                  <div className="text-[9px] font-black text-red-300 uppercase tracking-widest pt-1.5 text-shadow-premium">▼ Chi phí</div>
                  {dailyStats.foodCost > 0 && (
                    <div className="flex justify-between items-center pl-1 text-[10px]">
                      <span className="text-slate-200 text-shadow-subtle">Ăn uống</span>
                      <span className="font-bold text-red-300 font-mono text-shadow-subtle">-{dailyStats.foodCost.toLocaleString()}</span>
                    </div>
                  )}
                  {dailyStats.rentCost > 0 && (
                    <div className="flex justify-between items-center pl-1 text-[10px]">
                      <span className="text-slate-200 text-shadow-subtle">Thuê nhà</span>
                      <span className="font-bold text-red-300 font-mono text-shadow-subtle">-{dailyStats.rentCost.toLocaleString()}</span>
                    </div>
                  )}
                  {dailyStats.transportCost > 0 && (
                    <div className="flex justify-between items-center pl-1 text-[10px]">
                      <span className="text-slate-200 text-shadow-subtle">Di chuyển</span>
                      <span className="font-bold text-red-300 font-mono text-shadow-subtle">-{dailyStats.transportCost.toLocaleString()}</span>
                    </div>
                  )}
                  {dailyStats.livingAloneCost > 0 && (
                    <div className="flex justify-between items-center pl-1 text-[10px]">
                      <span className="text-slate-200 text-shadow-subtle">Phí sinh hoạt</span>
                      <span className="font-bold text-red-300 font-mono text-shadow-subtle">-{dailyStats.livingAloneCost.toLocaleString()}</span>
                    </div>
                  )}
                  {dailyStats.intensiveStudyCost > 0 && (
                    <div className="flex justify-between items-center pl-1 text-[10px]">
                      <span className="text-slate-200 text-shadow-subtle">Tăng cường học</span>
                      <span className="font-bold text-red-300 font-mono text-shadow-subtle">-{dailyStats.intensiveStudyCost.toLocaleString()}</span>
                    </div>
                  )}
                  {dailyStats.dailyTuition > 0 && (
                    <div className="flex justify-between items-center pl-1 text-[10px]">
                      <span className="text-slate-200 text-shadow-subtle">Học phí hằng ngày</span>
                      <span className="font-bold text-red-300 font-mono text-shadow-subtle">-{dailyStats.dailyTuition.toLocaleString()}</span>
                    </div>
                  )}
                  {dailyStats.assetMaintenance > 0 && (
                    <div className="flex justify-between items-center pl-1 text-[10px]">
                      <span className="text-slate-200 text-shadow-subtle">Bảo trì tài sản</span>
                      <span className="font-bold text-red-300 font-mono text-shadow-subtle">-{dailyStats.assetMaintenance.toLocaleString()}</span>
                    </div>
                  )}
                  {dailyStats.agingCost > 0 && (
                    <div className="flex justify-between items-center pl-1 text-[10px]">
                      <span className="text-red-300 font-bold text-shadow-subtle">Lão hóa / Y tế</span>
                      <span className="font-bold text-red-300 font-mono text-shadow-subtle">-{dailyStats.agingCost.toLocaleString()}</span>
                    </div>
                  )}
                  <div className="flex justify-between items-center bg-red-500/10 px-1.5 py-0.5 rounded text-[10px] border border-red-500/20">
                    <span className="font-black text-red-300 uppercase text-shadow-premium">Tổng chi</span>
                    <span className="font-bold text-red-300 font-mono text-shadow-premium">-{dailyStats.expenses.toLocaleString()}</span>
                  </div>
                </div>

                {/* Collapsed view summary layout for mobile */}
                {!isCashflowExpanded && (
                  <div className="grid grid-cols-3 gap-1 pt-1.5 border-t border-white/5 sm:hidden">
                    <div className="text-center">
                      <div className="text-[8px] text-slate-300 font-bold uppercase text-shadow-subtle">Thu</div>
                      <div className="text-[10px] font-bold text-emerald-300 text-shadow-subtle">+{dailyStats.income.toLocaleString()}</div>
                    </div>
                    <div className="text-center">
                      <div className="text-[8px] text-slate-300 font-bold uppercase text-shadow-subtle">Chi</div>
                      <div className="text-[10px] font-bold text-red-300 text-shadow-subtle">-{dailyStats.expenses.toLocaleString()}</div>
                    </div>
                    <div className="text-center">
                      <div className="text-[8px] text-slate-300 font-bold uppercase text-shadow-subtle">Dư</div>
                      <div className={`text-[10px] font-black text-shadow-premium ${dailyStats.balance >= 0 ? 'text-emerald-300' : 'text-red-300'}`}>
                        {dailyStats.balance >= 0 ? '+' : ''}{dailyStats.balance.toLocaleString()}
                      </div>
                    </div>
                  </div>
                )}

                {/* Overall Surplus */}
                <div className="pt-2 mt-1 border-t border-white/10 flex justify-between items-center">
                  <span className="text-[10px] font-black text-white uppercase">Thặng dư</span>
                  <span className={`text-xs font-black font-mono ${dailyStats.balance >= 0 ? 'text-emerald-500' : 'text-red-500'}`}>
                    {dailyStats.balance >= 0 ? '+' : ''}{dailyStats.balance.toLocaleString()}đ
                  </span>
                </div>
              </div>
            </div>

            {/* Education Card */}
            <div className="col-span-1 border border-white/10 p-3 sm:p-6 rounded-2xl relative overflow-hidden group hover:border-blue-500/30 transition-all flex flex-col justify-between bg-zinc-950/40">
              {/* Background image */}
              <div className="absolute inset-0 z-0 pointer-events-none">
                <img
                  src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=600&q=92"
                  alt=""
                  className="w-full h-full object-cover opacity-30 group-hover:scale-102 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/95 via-zinc-950/60 to-zinc-950/20" />
              </div>

              <div className="absolute top-0 right-0 p-2 opacity-5 relative z-10">
                <GraduationCap className="w-10 h-10 text-blue-400" />
              </div>
              <div className="relative z-10">
                <h3 className="text-[10px] font-black text-slate-300 uppercase tracking-wider mb-2 text-shadow-premium">Học vấn</h3>
                <div className="space-y-2">
                  <div className="font-bold text-white text-xs sm:text-sm font-display leading-tight truncate">
                    {life.activeEducation ? (
                      life.activeEducation.level === 'Highschool' ? formatSemester(life.activeEducation.totalDaysStudied || 0) :
                      `${EDUCATION_LABELS[life.activeEducation.level]}`
                    ) : (
                      life.education === 'JuniorHigh' ? 'Cấp 2 (THCS)' :
                      life.education === 'Highschool' ? 'Cấp 3 (THPT)' :
                      life.education === 'Vocational' ? 'Bằng Nghề' :
                      life.education === 'University' ? 'Cử nhân' :
                      life.education === 'PHD' ? 'Tiến sĩ' : 
                      'Chưa đi học'
                    )}
                  </div>
                  {life.activeEducation && (
                    <div className="space-y-1">
                      <div className="flex justify-between items-end text-[9px] font-bold text-slate-500">
                        <span>Tiến độ</span>
                        <span>{Math.round(((life.activeEducation.totalDaysStudied || 0) / life.activeEducation.duration) * 100)}%</span>
                      </div>
                      <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-blue-500"
                          style={{ width: `${Math.min(100, ((life.activeEducation.totalDaysStudied || 0) / life.activeEducation.duration) * 100)}%` }}
                        />
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-1 pt-1">
                    <div className="px-2 py-1 bg-white/5 rounded-lg text-center">
                      <div className="text-[8px] text-slate-500 font-bold uppercase">IQ</div>
                      <div className="text-xs font-black text-white">{life.iq}</div>
                    </div>
                    <div className="px-2 py-1 bg-white/5 rounded-lg text-center">
                      <div className="text-[8px] text-slate-500 font-bold uppercase">EQ</div>
                      <div className="text-xs font-black text-white">{life.eq}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Education Exams Actions */}
              {(life.activeEducation?.status === 'ready_for_exam' || life.activeEducation?.status === 'failed_exam') && (
                <div className="flex flex-col gap-1 mt-2.5 pt-2 border-t border-white/5 w-full relative z-10">
                  <button
                    onClick={life.activeEducation.status === 'ready_for_exam' ? takeEducationExam : retakeEducationExam}
                    disabled={isHospitalized}
                    className={`w-full py-1.5 text-white text-[9px] font-black uppercase tracking-wider rounded-lg shadow-md transition-all touch-target ${isHospitalized ? 'bg-white/5 text-slate-600 cursor-not-allowed' : 'bg-blue-500 hover:bg-blue-400 active:scale-95'}`}
                  >
                    {life.activeEducation.status === 'ready_for_exam' ? 'Dự thi' : 'Thi lại'}
                  </button>
                  <button
                    onClick={bribeEducationExam}
                    disabled={isHospitalized}
                    className={`w-full py-1.5 text-[9px] font-black uppercase tracking-wider rounded-lg border transition-all touch-target ${isHospitalized ? 'bg-white/5 border-white/5 text-slate-600 cursor-not-allowed' : 'bg-amber-500/20 hover:bg-amber-500/30 text-amber-500 border-amber-500/20 active:scale-95'}`}
                  >
                    Hối lộ
                  </button>
                </div>
              )}
            </div>

            {/* Job Card */}
            <div className="col-span-1 border border-white/10 p-3 sm:p-6 rounded-2xl relative overflow-hidden group hover:border-emerald-500/30 transition-all flex flex-col justify-between bg-zinc-950/40">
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

              <div className="absolute top-0 right-0 p-2 opacity-5 relative z-10">
                <Briefcase className="w-10 h-10 text-emerald-400" />
              </div>
              <div className="relative z-10">
                <h3 className="text-[10px] font-black text-slate-300 uppercase tracking-wider mb-2 text-shadow-premium">Việc làm</h3>
                <div className="space-y-2">
                  <div className="font-bold text-white text-xs sm:text-sm font-display leading-tight truncate text-shadow-premium">
                    {life.currentJob?.name || 'Thất nghiệp'}
                  </div>
                  {life.currentJob && (
                    <div className="text-[10px] font-bold text-emerald-300 text-shadow-subtle">
                      +{dailyStats.jobGross.toLocaleString()}đ/đ
                    </div>
                  )}

                  {/* Freelance Sub-info */}
                  {life.currentPartTime && (
                    <div className="bg-white/5 p-1.5 rounded-lg border border-white/5 text-[9px] relative z-20">
                      <div className="font-bold text-indigo-300 truncate text-shadow-subtle">{life.currentPartTime.name}</div>
                      <div className="text-slate-200 mt-0.5 text-shadow-subtle">
                        Còn {Math.max(0, life.currentPartTime.duration - (life.time - (life.currentPartTime.startTime || 0) - (life.currentPartTime.pausedDays || 0)))} ngày
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {!life.lifestyle.hasBeenKickedOut && (
              <div className="col-span-1 border border-white/10 p-3 sm:p-6 rounded-2xl relative overflow-hidden group hover:border-rose-500/30 transition-all flex flex-col justify-between bg-zinc-950/40">
                {/* Background image */}
                <div className="absolute inset-0 z-0 pointer-events-none">
                  <img
                    src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=92"
                    alt=""
                    className="w-full h-full object-cover opacity-30 group-hover:scale-102 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/95 via-zinc-950/60 to-zinc-950/20" />
                </div>

                <div className="absolute top-0 right-0 p-2 opacity-5 relative z-10">
                  <Heart className="w-10 h-10 text-rose-400" />
                </div>
                <div className="relative z-10">
                  <h3 className="text-[10px] font-black text-slate-300 uppercase tracking-wider mb-2 text-shadow-premium">Phụ huynh</h3>
                  <div className="space-y-2">
                    <div className="font-bold text-white text-xs sm:text-sm font-display leading-tight text-shadow-premium">
                      Hài lòng {Math.round(life.parentSatisfaction)}%
                    </div>
                    <div className="space-y-1">
                      <div className="flex justify-between items-end text-[9px] font-bold text-slate-400">
                        <span>Mức độ</span>
                        <span>{life.parentSatisfaction < 50 ? 'Cắt trợ cấp' : 'Ổn định'}</span>
                      </div>
                      <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${life.parentSatisfaction < 30 ? 'bg-red-500' : life.parentSatisfaction < 50 ? 'bg-amber-500' : 'bg-rose-500'}`}
                          style={{ width: `${Math.min(100, Math.max(0, life.parentSatisfaction))}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 sm:gap-6">
            {/* Journal - reduced height for mobile */}
            <div className="lg:col-span-2 border border-white/5 p-4 rounded-2xl flex flex-col h-[250px] sm:h-[650px] shadow-lg relative overflow-hidden group bg-zinc-950/40">
              {/* Background image */}
              <div className="absolute inset-0 z-0 pointer-events-none">
                <img
                  src="https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=600&q=92"
                  alt=""
                  className="w-full h-full object-cover opacity-[0.15] group-hover:scale-[1.02] transition-transform duration-700 ease-out"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/95 via-zinc-950/70 to-zinc-950/30" />
              </div>

              <div className="flex justify-between items-center mb-3 relative z-10">
                <h3 className="text-[10px] font-black text-slate-300 uppercase tracking-wider text-shadow-premium">Nhật ký hành trình</h3>
                <div className="flex items-center gap-1.5 px-2.5 py-0.5 bg-white/5 rounded-full border border-white/5">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
                  <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Đang chạy</span>
                </div>
              </div>
              <div className="flex-1 space-y-3 overflow-y-auto pr-1 scrollbar-hide relative z-10">
                {life.history.slice().reverse().map((log, i) => {
                  const isSpecial = log.includes('[SỰ KIỆN ĐẶC BIỆT]');
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -5 }}
                      animate={{ opacity: 1, x: 0 }}
                      className={`group relative pl-3.5 pb-1 border-l-2 ${isSpecial ? 'border-amber-500/50' : (i === 0 ? 'border-emerald-500/50' : 'border-white/5')}`}
                    >
                      <div className={`absolute left-[-4px] top-0.5 w-1.5 h-1.5 rounded-full ${isSpecial ? 'bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.6)]' : (i === 0 ? 'bg-emerald-500 shadow-[0_0_6px_rgba(16,185,129,0.5)]' : 'bg-zinc-700')}`}></div>
                      <div className={`p-2.5 rounded-xl transition-all ${isSpecial
                          ? 'bg-gradient-to-br from-amber-500/10 to-orange-500/5 text-amber-50 border border-amber-500/20'
                          : log.includes('[SỰ KIỆN]')
                            ? 'bg-blue-500/5 text-blue-100 border border-blue-500/15'
                            : (i === 0 ? 'bg-white/10 text-white border border-white/10' : 'bg-white/5 text-slate-400')
                        }`}>
                        <div className="text-[11px] font-medium leading-relaxed italic">
                          {log}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Transaction History - reduced height for mobile */}
            <div className="border border-white/5 p-4 rounded-2xl flex flex-col h-[200px] sm:h-[300px] shadow-lg relative overflow-hidden group bg-zinc-950/40">
              {/* Background image */}
              <div className="absolute inset-0 z-0 pointer-events-none">
                <img
                  src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=600&q=92"
                  alt=""
                  className="w-full h-full object-cover opacity-[0.15] group-hover:scale-[1.02] transition-transform duration-700 ease-out"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/95 via-zinc-950/70 to-zinc-950/30" />
              </div>

              <div className="flex justify-between items-center mb-3 relative z-10">
                <div className="flex items-center gap-1.5">
                  <History className="w-3.5 h-3.5 text-blue-400" />
                  <h3 className="text-[10px] font-black text-slate-300 uppercase tracking-wider text-shadow-premium">Sao kê tài khoản</h3>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto space-y-1.5 pr-1 scrollbar-hide relative z-10">
                {life.transactions.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center opacity-30 py-6">
                    <History className="w-6 h-6 mb-1 text-slate-600" />
                    <p className="text-[9px] font-bold uppercase tracking-widest text-slate-500">Trống</p>
                  </div>
                ) : (
                  life.transactions.slice().reverse().map((t, i) => (
                    <motion.div
                      key={i}
                      className="flex items-center justify-between p-2 bg-white/[0.01] border border-white/5 rounded-xl"
                    >
                      <div className="flex flex-col">
                        <span className="text-xs text-white font-bold tracking-tight">{t.description}</span>
                        <span className="text-[9px] text-slate-500 font-mono">Ngày {t.time}</span>
                      </div>
                      <div className={`text-xs font-black tabular-nums font-mono ${t.type === 'income' ? 'text-emerald-500' : 'text-red-500'}`}>
                        {t.type === 'income' ? '+' : '-'}{Math.abs(t.amount).toLocaleString()}
                      </div>
                    </motion.div>
                  ))
                )}
              </div>
            </div>
          </div>
        </>
      ) : (
        /* Education History Tab */
        <div className="space-y-4">
          <div className="bg-zinc-900/30 border border-white/5 p-4 sm:p-8 rounded-2xl shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-5">
              <GraduationCap className="w-16 h-16 text-indigo-400" />
            </div>
            <h3 className="text-base sm:text-xl font-black text-white mb-1">Lịch sử Học vấn</h3>
            <p className="text-xs text-slate-400 mb-4 sm:mb-6">Hành trình tri thức và các quyết định giáo dục của bạn.</p>

            {(!life.educationHistory || life.educationHistory.length === 0) ? (
              <div className="text-center py-8 opacity-50 border border-dashed border-white/10 rounded-2xl">
                <GraduationCap className="w-10 h-10 mx-auto mb-2 text-slate-500" />
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">Chưa tốt nghiệp</p>
              </div>
            ) : (
              <div className="relative">
                <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-white/5 rounded-full"></div>
                <div className="space-y-4 relative z-10">
                  {life.educationHistory.map((edu, idx) => (
                    <div key={idx} className="flex items-start gap-3 sm:gap-4">
                      <div className={`w-8 h-8 rounded-xl flex-shrink-0 flex items-center justify-center shadow-md ${
                        edu.type === 'Private' ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/20' : 'bg-blue-500/20 text-blue-400 border border-blue-500/20'
                      }`}>
                        {edu.type === 'Private' ? <Sparkles className="w-3.5 h-3.5" /> : <GraduationCap className="w-3.5 h-3.5" />}
                      </div>
                      <div className={`flex-1 p-3 rounded-xl border ${
                        edu.type === 'Private' ? 'bg-indigo-500/5 border-indigo-500/10' : 'bg-blue-500/5 border-blue-500/10'
                      }`}>
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <h4 className="text-xs font-black text-white">{EDUCATION_LABELS[edu.level]}</h4>
                          <span className="text-[9px] font-mono text-slate-500 bg-black/20 px-1.5 py-0.5 rounded">Ngày {edu.finishTime}</span>
                        </div>
                        <div className="flex items-center gap-1.5 mt-1">
                          <span className={`text-[9px] font-black uppercase tracking-widest px-1.5 py-0.5 rounded ${edu.type === 'Private' ? 'bg-indigo-500/20 text-indigo-400' : 'bg-blue-500/20 text-blue-400'}`}>
                            Hệ {edu.type === 'Private' ? 'Dân lập' : 'Công lập'}
                          </span>
                          {edu.type === 'Private' && (
                            <span className="text-[9px] font-bold text-indigo-300 italic">
                              (Elite Network Buff)
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default OverviewTab;
