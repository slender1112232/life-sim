import React from 'react';
import { motion } from 'motion/react';
import { 
  Quote, Sparkles, GraduationCap, Zap, Heart, Briefcase, 
  TrendingUp, History 
} from 'lucide-react';
import { useGame } from '../../contexts/GameContext';
import { EDUCATION_LABELS, MAJORS } from '../../constants';
import { formatSemester } from '../../utils/formatters';

const OverviewTab: React.FC = () => {
  const { 
    life, dailyStats, takeEducationExam, retakeEducationExam, bribeEducationExam, RETAKE_FEE 
  } = useGame();

  const [subTab, setSubTab] = React.useState<'dashboard' | 'education'>('dashboard');

  const getMajorName = (majorId?: string) => {
    if (!majorId) return '';
    const allMajors = [...MAJORS.Vocational, ...MAJORS.University, ...MAJORS.PHD];
    return allMajors.find(m => m.id === majorId)?.name || '';
  };

  return (
    <motion.div
      key="overview"
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      className="space-y-3 sm:space-y-6"
    >
      {/* Motivations Section */}
      {life.motivations && life.motivations.length > 0 && (
        <div className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-white/5 p-2 sm:p-6 rounded-2xl sm:rounded-[32px] relative overflow-hidden group shadow-xl shadow-indigo-500/5">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Quote className="w-12 h-12 text-indigo-400" />
          </div>
          <div className="flex items-center gap-2 mb-2 sm:mb-4">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            <h3 className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.3em]">Kim chỉ nam</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2 sm:gap-4">
            {life.motivations.map((m, i) => (
              <div key={i} className="relative pl-3 border-l-2 border-indigo-500/30">
                <p className="text-[11px] text-slate-300 font-medium leading-relaxed italic group-hover:text-white transition-colors">
                  "{m}"
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Sub Tabs Toggle */}
      <div className="flex items-center gap-2 bg-black/20 p-1.5 rounded-2xl border border-white/5 w-fit">
        <button
          onClick={() => setSubTab('dashboard')}
          className={`px-6 py-2.5 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all ${subTab === 'dashboard' ? 'bg-white text-black shadow-lg shadow-white/10' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
        >
          Bảng điều khiển
        </button>
        <button
          onClick={() => setSubTab('education')}
          className={`px-6 py-2.5 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all ${subTab === 'education' ? 'bg-white text-black shadow-lg shadow-white/10' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
        >
          Hồ sơ Học vấn
        </button>
      </div>

      {subTab === 'dashboard' ? (
        <>
          {/* Top Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
        {/* Education Card */}
        <div className="bg-zinc-900/40 backdrop-blur-xl border border-white/10 p-2 sm:p-6 rounded-xl sm:rounded-3xl relative overflow-hidden group hover:border-blue-500/30 hover:bg-zinc-900/60 transition-all">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <GraduationCap className="w-12 h-12 sm:w-16 sm:h-16 text-blue-400" />
          </div>
          <h3 className="text-[9px] font-black text-slate-400 uppercase tracking-[0.15em] mb-4">Trình độ học vấn</h3>

          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-400 shadow-inner">
                <GraduationCap className="w-4 h-4 sm:w-6 sm:h-6" />
              </div>
              <div>
                <div className="font-bold text-white text-sm sm:text-base font-display leading-tight">
                  {life.activeEducation ? (
                    life.activeEducation.level === 'Highschool' ? formatSemester(life.activeEducation.totalDaysStudied || 0) :
                    `Sinh viên ${getMajorName(life.activeEducation.majorId) || EDUCATION_LABELS[life.activeEducation.level]}`
                  ) : (
                    life.education === 'JuniorHigh' ? 'Cấp 2 (THCS)' :
                    life.education === 'Highschool' ? 'Cấp 3 (THPT)' :
                    life.education === 'Vocational' ? `Bằng Nghề: ${getMajorName(life.educationHistory.find(h => h.level === 'Vocational')?.majorId)}` :
                    life.education === 'University' ? `Cử nhân ${getMajorName(life.educationHistory.find(h => h.level === 'University')?.majorId)}` :
                    life.education === 'PHD' ? `Tiến sĩ ${getMajorName(life.educationHistory.find(h => h.level === 'PHD')?.majorId)}` : 
                    'Chưa có bằng cấp'
                  )}
                </div>
                <div className="text-[10px] text-primary-400/80 font-black uppercase tracking-widest mt-0.5 flex items-center gap-2">
                  {life.activeEducation ? (
                    <>
                      <span>Đang học {EDUCATION_LABELS[life.activeEducation.level]}</span>
                      {life.activeEducation.isPaused && <span className="px-1.5 py-0.5 bg-white/5 text-[8px] rounded border border-white/10">Tạm dừng</span>}
                    </>
                  ) : 'Bằng cấp hiện tại'}
                </div>
              </div>
            </div>

            {life.activeEducation && (
              <div className="space-y-1.5">
                <div className="flex justify-between items-end">
                  <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Tiến độ khóa học</span>
                  <span className="text-[10px] font-black text-white font-mono">{Math.round(((life.activeEducation.totalDaysStudied || 0) / life.activeEducation.duration) * 100)}%</span>
                </div>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min(100, ((life.activeEducation.totalDaysStudied || 0) / life.activeEducation.duration) * 100)}%` }}
                    className="h-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.3)]"
                  />
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 gap-1.5 sm:gap-2 pt-1 sm:pt-2">
              <div className="p-3 bg-white/5 border border-white/5 rounded-2xl">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">IQ</span>
                  <Zap className="w-3 h-3 text-blue-400" />
                </div>
                <div className="text-base sm:text-xl font-black text-white tabular-nums">{life.iq}</div>
              </div>
              <div className="p-3 bg-white/5 border border-white/5 rounded-2xl">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">EQ</span>
                  <Heart className="w-3 h-3 text-red-400" />
                </div>
                <div className="text-base sm:text-xl font-black text-white tabular-nums">{life.eq}</div>
              </div>
            </div>

            {(life.activeEducation?.status === 'ready_for_exam' || life.activeEducation?.status === 'failed_exam') && (
              <div className="flex gap-2 pt-2">
                <button
                  onClick={life.activeEducation.status === 'ready_for_exam' ? takeEducationExam : retakeEducationExam}
                  className="flex-1 py-2 bg-blue-500 hover:bg-blue-400 text-white text-[10px] font-black uppercase tracking-widest rounded-xl shadow-lg transition-all active:scale-95"
                >
                  {life.activeEducation.status === 'ready_for_exam' ? 'Dự thi' : `Thi lại (${RETAKE_FEE.toLocaleString()}đ)`}
                </button>
                <button
                  onClick={bribeEducationExam}
                  className="px-3 py-2 bg-amber-500/20 hover:bg-amber-500/30 text-amber-500 text-[10px] font-black uppercase tracking-widest rounded-xl border border-amber-500/30 transition-all active:scale-95"
                  title="Hối lộ bạn bè (200k)"
                >
                  Hối lộ
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Job Card */}
        <div className="bg-zinc-900/40 backdrop-blur-xl border border-white/10 p-2 sm:p-6 rounded-xl sm:rounded-3xl relative overflow-hidden group hover:border-emerald-500/30 hover:bg-zinc-900/60 transition-all">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <Briefcase className="w-12 h-12 sm:w-16 sm:h-16 text-emerald-400" />
          </div>
          <h3 className="text-[9px] font-black text-slate-400 uppercase tracking-[0.15em] mb-4">Việc làm hiện tại</h3>
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className={`w-8 h-8 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-inner ${life.currentJob ? 'bg-emerald-500/10 text-emerald-400' : 'bg-white/5 text-slate-600'}`}>
                <Briefcase className="w-4 h-4 sm:w-6 sm:h-6" />
              </div>
              <div className="min-w-0">
                <div className="font-bold text-white text-sm sm:text-base font-display leading-tight truncate">{life.currentJob?.name || 'Chưa có việc làm'}</div>
                <div className="text-[10px] text-emerald-400/80 font-black uppercase tracking-widest mt-0.5">
                  Chính thức
                </div>
              </div>
            </div>
            {life.currentJob && (
              <div className="bg-white/5 p-3 rounded-xl border border-white/5 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Lương cứng</span>
                  <span className="text-[10px] text-slate-300 font-bold font-mono">
                    {dailyStats.baseJobGross?.toLocaleString() || 0}đ
                  </span>
                </div>
                {dailyStats.iqMultiplier > 1 && (
                  <div className="flex justify-between items-center">
                    <span className="text-[9px] font-black text-blue-400 uppercase tracking-widest">Thưởng năng lực (IQ)</span>
                    <span className="text-[10px] text-blue-400 font-bold font-mono">
                      +{(Math.round((dailyStats.iqMultiplier - 1) * 100))}%
                    </span>
                  </div>
                )}
                <div className="pt-2 border-t border-white/10 flex justify-between items-center">
                  <span className="text-[9px] font-black text-emerald-500 uppercase tracking-widest">Tổng (Gross)</span>
                  <span className="text-[11px] text-emerald-400 font-black font-mono">
                    +{dailyStats.jobGross.toLocaleString()}đ
                  </span>
                </div>
              </div>
            )}

            {life.currentPartTime && (
              <div className="mt-4 pt-4 border-t border-white/5 space-y-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400">
                    <Zap className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[11px] font-bold text-white truncate">{life.currentPartTime.name}</div>
                    <div className="text-[8px] text-indigo-400 font-black uppercase tracking-widest">Hợp đồng Freelance</div>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] font-black text-white font-mono">
                      {Math.max(0, life.currentPartTime.duration - (life.time - (life.currentPartTime.startTime || 0)))} ngày
                    </div>
                    <div className="text-[7px] text-slate-500 font-bold uppercase">Còn lại</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Cashflow Card */}
        <div className="bg-zinc-900/40 backdrop-blur-xl border border-white/10 p-2 sm:p-6 rounded-xl sm:rounded-3xl relative overflow-hidden group hover:border-blue-500/30 hover:bg-zinc-900/60 transition-all">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <TrendingUp className="w-12 h-12 sm:w-16 sm:h-16 text-blue-400" />
          </div>
          <h3 className="text-[9px] font-black text-slate-400 uppercase tracking-[0.15em] mb-4">Tài chính (/ ngày)</h3>
          <div className="space-y-1.5">
            <div className="text-[9px] font-black text-emerald-500/60 uppercase tracking-widest pt-1">▲ Thu nhập</div>
            {dailyStats.jobGross > 0 && (
              <div className="flex justify-between items-center pl-2">
                <span className="text-[9px] text-slate-500">Lương chính (Gross)</span>
                <span className="text-[9px] font-bold text-emerald-400/70 tabular-nums font-mono">+{dailyStats.jobGross.toLocaleString()}</span>
              </div>
            )}
            {dailyStats.jobTax > 0 && (
              <div className="flex justify-between items-center pl-2">
                <span className="text-[9px] text-red-500/60">Thuế TNCN</span>
                <span className="text-[9px] font-bold text-red-400/70 tabular-nums font-mono">-{dailyStats.jobTax.toLocaleString()}</span>
              </div>
            )}
            {dailyStats.ptIncome > 0 && (
              <div className="flex justify-between items-center pl-2">
                <span className="text-[9px] text-slate-500">Freelance</span>
                <span className="text-[9px] font-bold text-emerald-400/70 tabular-nums font-mono">+{dailyStats.ptIncome.toLocaleString()}</span>
              </div>
            )}
            {dailyStats.allowance > 0 && (
              <div className="flex justify-between items-center pl-2">
                <span className="text-[9px] text-slate-500">Trợ cấp GĐ</span>
                <span className="text-[9px] font-bold text-emerald-400/70 tabular-nums font-mono">+{dailyStats.allowance.toLocaleString()}</span>
              </div>
            )}
            <div className="flex justify-between items-center bg-emerald-500/5 px-2 py-1 rounded-lg">
              <span className="text-[9px] font-black text-emerald-400 uppercase">Tổng thu</span>
              <span className="text-xs font-bold text-emerald-400 tabular-nums font-mono">+{dailyStats.income.toLocaleString()}</span>
            </div>

            <div className="text-[9px] font-black text-red-500/60 uppercase tracking-widest pt-2">▼ Chi phí</div>
            {dailyStats.foodCost > 0 && (
              <div className="flex justify-between items-center pl-2">
                <span className="text-[9px] text-slate-500">Ăn uống</span>
                <span className="text-[9px] font-bold text-red-400/70 tabular-nums font-mono">-{dailyStats.foodCost.toLocaleString()}</span>
              </div>
            )}
            {dailyStats.rentCost > 0 && (
              <div className="flex justify-between items-center pl-2">
                <span className="text-[9px] text-slate-500">Thuê nhà</span>
                <span className="text-[9px] font-bold text-red-400/70 tabular-nums font-mono">-{dailyStats.rentCost.toLocaleString()}</span>
              </div>
            )}
            {dailyStats.transportCost > 0 && (
              <div className="flex justify-between items-center pl-2">
                <span className="text-[9px] text-slate-500">Di chuyển</span>
                <span className="text-[9px] font-bold text-red-400/70 tabular-nums font-mono">-{dailyStats.transportCost.toLocaleString()}</span>
              </div>
            )}
            {dailyStats.livingAloneCost > 0 && (
              <div className="flex justify-between items-center pl-2">
                <span className="text-[9px] text-slate-500">Phí sinh hoạt</span>
                <span className="text-[9px] font-bold text-red-400/70 tabular-nums font-mono">-{dailyStats.livingAloneCost.toLocaleString()}</span>
              </div>
            )}
            {dailyStats.intensiveStudyCost > 0 && (
              <div className="flex justify-between items-center pl-2">
                <span className="text-[9px] text-slate-500">Học tăng cường</span>
                <span className="text-[9px] font-bold text-red-400/70 tabular-nums font-mono">-{dailyStats.intensiveStudyCost.toLocaleString()}</span>
              </div>
            )}
            {dailyStats.dailyTuition > 0 && (
              <div className="flex justify-between items-center pl-2">
                <span className="text-[9px] text-slate-500">Tiền học hằng ngày</span>
                <span className="text-[9px] font-bold text-red-400/70 tabular-nums font-mono">-{dailyStats.dailyTuition.toLocaleString()}</span>
              </div>
            )}
            {dailyStats.assetMaintenance > 0 && (
              <div className="flex justify-between items-center pl-2">
                <span className="text-[9px] text-slate-500">Bảo trì tài sản</span>
                <span className="text-[9px] font-bold text-red-400/70 tabular-nums font-mono">-{dailyStats.assetMaintenance.toLocaleString()}</span>
              </div>
            )}
            {dailyStats.agingCost > 0 && (
              <div className="flex justify-between items-center pl-2">
                <span className="text-[9px] text-red-400 font-bold">Lão hóa / Y tế</span>
                <span className="text-[9px] font-bold text-red-500 tabular-nums font-mono">-{dailyStats.agingCost.toLocaleString()}</span>
              </div>
            )}
            {dailyStats.hasFinanceBuff && (
              <div className="flex justify-between items-center pl-2">
                <span className="text-[8px] text-emerald-500 font-bold italic">Buff: Tư duy tài chính (-10%)</span>
                <span className="text-[8px] text-emerald-500/60 font-bold">Áp dụng</span>
              </div>
            )}
            <div className="flex justify-between items-center bg-red-500/5 px-2 py-1 rounded-lg">
              <span className="text-[9px] font-black text-red-400 uppercase">Tổng chi</span>
              <span className="text-xs font-bold text-red-400 tabular-nums font-mono">-{dailyStats.expenses.toLocaleString()}</span>
            </div>
            <div className="pt-3 mt-1 border-t border-white/10 flex justify-between items-center">
              <span className="text-[9px] font-black text-white uppercase tracking-widest">Thặng dư</span>
              <span className={`text-xs font-black tabular-nums font-mono ${dailyStats.balance >= 0 ? 'text-emerald-500' : 'text-red-500'}`}>
                {dailyStats.balance >= 0 ? '+' : ''}{dailyStats.balance.toLocaleString()}đ
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 sm:gap-6">
        {/* Journal */}
        <div className="lg:col-span-2 bg-zinc-900/40 backdrop-blur-xl border border-white/5 p-3 sm:p-8 rounded-xl sm:rounded-3xl relative overflow-hidden flex flex-col h-[350px] sm:h-[650px] shadow-2xl">
          <div className="flex justify-between items-center mb-4 sm:mb-8">
            <h3 className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em]">Nhật ký hành trình</h3>
            <div className="flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full border border-white/5">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
              <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Đang cập nhật</span>
            </div>
          </div>
          <div className="flex-1 space-y-4 overflow-y-auto pr-2 sm:pr-4 no-scrollbar">
            {life.history.slice().reverse().map((log, i) => {
              const isSpecial = log.includes('[SỰ KIỆN ĐẶC BIỆT]');
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className={`group relative pl-4 sm:pl-6 pb-2 border-l-2 ${isSpecial ? 'border-amber-500/50' : (i === 0 ? 'border-emerald-500/50' : 'border-white/5')}`}
                >
                  <div className={`absolute left-[-4px] sm:left-[-5px] top-0 w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full ${isSpecial ? 'bg-amber-500 shadow-[0_0_12px_rgba(245,158,11,0.6)]' : (i === 0 ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 'bg-zinc-700')}`}></div>
                  <div className={`p-3 sm:p-4 rounded-xl sm:rounded-2xl transition-all ${isSpecial
                      ? 'bg-gradient-to-br from-amber-500/20 to-orange-500/10 text-amber-50 border border-amber-500/30 shadow-lg shadow-amber-500/5'
                      : log.includes('[SỰ KIỆN]')
                        ? 'bg-blue-500/10 text-blue-100 border border-blue-500/20'
                        : (i === 0 ? 'bg-white/10 text-white shadow-xl shadow-black/20 ring-1 ring-white/10' : 'bg-white/5 text-slate-400 group-hover:bg-white/8')
                    }`}>
                    <div className="text-[10px] sm:text-[11px] font-bold leading-relaxed italic">
                      {log}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="space-y-6">
          {/* Transaction History */}
          <div className="bg-zinc-900/40 backdrop-blur-xl border border-white/5 p-3 sm:p-6 rounded-xl sm:rounded-3xl flex flex-col h-[250px] sm:h-[300px] shadow-2xl">
            <div className="flex justify-between items-center mb-3 sm:mb-6">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-blue-500/10 rounded-xl flex items-center justify-center">
                  <History className="w-3 h-3 sm:w-4 sm:h-4 text-blue-400" />
                </div>
                <h3 className="text-[9px] font-black text-slate-400 uppercase tracking-[0.15em]">Sao kê</h3>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto space-y-2 pr-2 no-scrollbar">
              {life.transactions.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center opacity-30">
                  <History className="w-8 h-8 mb-2" />
                  <p className="text-[9px] font-bold uppercase tracking-widest">Trống</p>
                </div>
              ) : (
                life.transactions.slice().reverse().map((t, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center justify-between p-2 sm:p-3 bg-white/[0.02] border border-white/5 rounded-xl sm:rounded-2xl"
                  >
                    <div className="flex flex-col gap-0.5">
                      <span className="text-[10px] text-white font-bold tracking-tight">{t.description}</span>
                      <span className="text-[8px] text-slate-500 font-mono">Ngày {t.time}</span>
                    </div>
                    <div className={`text-[10px] font-black tabular-nums font-mono ${t.type === 'income' ? 'text-emerald-500' : 'text-red-500'}`}>
                      {t.type === 'income' ? '+' : '-'}{Math.abs(t.amount).toLocaleString()}
                    </div>
                  </motion.div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
      </>
      ) : (
        <div className="space-y-6">
          <div className="bg-zinc-900/40 backdrop-blur-xl border border-white/5 p-4 sm:p-10 rounded-2xl sm:rounded-[32px] shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <GraduationCap className="w-20 h-20 sm:w-32 sm:h-32 text-indigo-400" />
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white mb-2">Lịch sử Học vấn</h3>
            <p className="text-sm text-slate-400 mb-6 sm:mb-8">Hành trình tri thức và các quyết định giáo dục của bạn.</p>

            {(!life.educationHistory || life.educationHistory.length === 0) ? (
              <div className="text-center py-10 opacity-50 border border-dashed border-white/10 rounded-3xl">
                <GraduationCap className="w-12 h-12 mx-auto mb-3 text-slate-500" />
                <p className="text-[11px] font-black uppercase tracking-widest text-slate-500">Chưa có dữ liệu tốt nghiệp</p>
              </div>
            ) : (
              <div className="relative">
                <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-white/5 rounded-full"></div>
                <div className="space-y-6 relative z-10">
                  {life.educationHistory.map((edu, idx) => (
                    <div key={idx} className="flex items-start gap-4 sm:gap-6">
                      <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl flex-shrink-0 flex items-center justify-center shadow-lg ${edu.type === 'Private' ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30' : 'bg-blue-500/20 text-blue-400 border border-blue-500/30'}`}>
                        {edu.type === 'Private' ? <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" /> : <GraduationCap className="w-4 h-4 sm:w-5 sm:h-5" />}
                      </div>
                      <div className={`flex-1 p-3 sm:p-5 rounded-xl sm:rounded-3xl border transition-all hover:scale-[1.01] ${edu.type === 'Private' ? 'bg-indigo-500/5 border-indigo-500/20 hover:bg-indigo-500/10' : 'bg-blue-500/5 border-blue-500/20 hover:bg-blue-500/10'}`}>
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                          <h4 className="text-base sm:text-lg font-black text-white">{EDUCATION_LABELS[edu.level]}</h4>
                          <span className="text-[10px] font-mono text-slate-400 bg-black/20 px-2 py-1 rounded-md w-fit">Ngày {edu.finishTime}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-lg ${edu.type === 'Private' ? 'bg-indigo-500/20 text-indigo-400' : 'bg-blue-500/20 text-blue-400'}`}>
                            Hệ {edu.type === 'Private' ? 'Dân lập' : 'Công lập'}
                          </span>
                          {edu.type === 'Private' && (
                            <span className="text-[9px] font-bold text-indigo-300 italic">
                              (Đã nhận Thưởng Đặc quyền Dân lập)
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
