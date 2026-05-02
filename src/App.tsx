/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, 
  Briefcase, 
  Home, 
  GraduationCap, 
  Wallet,
  Calendar,
  Sparkles,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  TrendingUp,
  Heart
} from 'lucide-react';
import { 
  LifeState, 
  Career, 
  LifeAsset, 
  EducationLevel, 
  ActiveEducation,
  PartTimeJob,
  Skill,
  ActiveLearning
} from './types';
import { 
  INITIAL_LIFE_STATE, 
  JOBS, 
  ASSETS_MARKET, 
  EDUCATION_TYPES, 
  TICK_INTERVAL,
  PART_TIME_JOBS_POOL,
  SKILLS,
  BROKER_FEE,
  DAILY_CONSUMPTION,
  FOOD_LEVELS,
  KICK_OUT_TIME
} from './constants';

export default function App() {
  const [life, setLife] = useState<LifeState>(() => {
    const entryLevel = PART_TIME_JOBS_POOL.filter(j => !j.requiredSkill).sort(() => 0.5 - Math.random());
    const skilled = PART_TIME_JOBS_POOL.filter(j => j.requiredSkill).sort(() => 0.5 - Math.random());
    
    const initialJobs = [
      ...entryLevel.slice(0, 3),
      ...skilled.slice(0, 2)
    ].map((job, index) => ({
      ...job,
      id: `pt-init-${index}`
    }));

    return {
      ...INITIAL_LIFE_STATE,
      availablePartTimeJobs: initialJobs,
      lifestyle: {
        foodLevel: 1, // Mặc định THCS (20k/ngày)
        hasBeenKickedOut: false
      }
    };
  });
  const [activeTab, setActiveTab] = useState<'overview' | 'career' | 'assets' | 'activities'>('overview');
  const [notification, setNotification] = useState<string | null>(null);
  const prevPartTimeRef = useRef(life.currentPartTime);

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  // Monitor Freelance completion
  useEffect(() => {
    if (prevPartTimeRef.current && !life.currentPartTime) {
      showNotification(`Hợp đồng Freelance "${prevPartTimeRef.current.name}" đã kết thúc!`);
    }
    prevPartTimeRef.current = life.currentPartTime;
  }, [life.currentPartTime]);

  const generateRandomJobs = () => {
    const entryLevel = PART_TIME_JOBS_POOL.filter(j => !j.requiredSkill).sort(() => 0.5 - Math.random());
    const skilled = PART_TIME_JOBS_POOL.filter(j => j.requiredSkill).sort(() => 0.5 - Math.random());
    
    const selected = [
      ...entryLevel.slice(0, 3),
      ...skilled.slice(0, 2)
    ];

    return selected.map((job, index) => ({
      ...job,
      id: `pt-${Date.now()}-${index}`
    }));
  };

  // Tính toán tài chính hàng ngày (cho mỗi giây/tick)
  // Giả định 1 tick = 1 ngày trong game để nhanh hơn
  const dailyStats = useMemo(() => {
    const jobIncome = life.currentJob ? life.currentJob.salary : 0;
    const ptIncome = life.currentPartTime ? life.currentPartTime.salary : 0;
    const allowance = life.time < 360 ? 20000 : 0;
    const income = jobIncome + ptIncome + allowance;
    
    const assetMaintenance = life.assets.reduce((acc, a) => acc + a.monthlyCost, 0);
    const hasHouse = life.assets.some(a => a.type === 'House');
    const hasCar = life.assets.some(a => a.type === 'Car');
    
    const foodCost = FOOD_LEVELS[life.lifestyle.foodLevel].cost;
    const rentCost = (life.lifestyle.hasBeenKickedOut && !hasHouse) ? DAILY_CONSUMPTION.rent : 0;
    const transportCost = (life.time < 360 || hasCar) ? 0 : DAILY_CONSUMPTION.transport;

    const consumption = foodCost + 
                        DAILY_CONSUMPTION.clothes_maint + 
                        rentCost + 
                        transportCost;

    const expenses = assetMaintenance + consumption + (life.time > 5400 ? 166666 : 0);
    return { income, expenses, balance: income - expenses, consumption };
  }, [life.currentJob, life.currentPartTime, life.assets, life.time, life.lifestyle]);

  // Game Loop - Real Time
  useEffect(() => {
    // Initial jobs
    setLife(prev => {
      if (prev.availablePartTimeJobs.length === 0) {
        return { ...prev, availablePartTimeJobs: generateRandomJobs() };
      }
      return prev;
    });

    const interval = setInterval(() => {
      setLife(prev => {
        const newTime = prev.time + 1;
        
        // Thu nhập
        const jobIncome = prev.currentJob ? prev.currentJob.salary : 0;
        const ptIncome = prev.currentPartTime ? prev.currentPartTime.salary : 0;
        const allowance = prev.time < 360 ? 20000 : 0;
        const dailyIncome = jobIncome + ptIncome + allowance;
        
        // Chi phí
        const assetMaintenance = prev.assets.reduce((acc, a) => acc + a.monthlyCost, 0);
        const hasHouse = prev.assets.some(a => a.type === 'House');
        const hasCar = prev.assets.some(a => a.type === 'Car');
        
        let hasBeenKickedOut = prev.lifestyle.hasBeenKickedOut;
        let foodLevel = prev.lifestyle.foodLevel;

        if (!hasBeenKickedOut && newTime >= KICK_OUT_TIME) {
          hasBeenKickedOut = true;
          foodLevel = 1; // Bắt đầu phải tự ăn cơm bụi
          showNotification("Bố mẹ đã 'tiễn' bạn ra khỏi nhà! Hãy tự lo cho bản thân.");
        }

        const foodCost = FOOD_LEVELS[foodLevel].cost;
        const rentCost = (hasBeenKickedOut && !hasHouse) ? DAILY_CONSUMPTION.rent : 0;
        const transportCost = (newTime < 360 || hasCar) ? 0 : DAILY_CONSUMPTION.transport;

        const consumption = foodCost + 
                            DAILY_CONSUMPTION.clothes_maint + 
                            rentCost + 
                            transportCost;

        const dailyExpenses = assetMaintenance + consumption + (newTime > 5400 ? 166666 : 0);
        const newMoney = prev.money + dailyIncome - dailyExpenses;

        let newState = { 
          ...prev, 
          time: newTime, 
          money: newMoney,
          lifestyle: {
            ...prev.lifestyle,
            hasBeenKickedOut,
            foodLevel
          }
        };

        // 1. Refresh available jobs every 30 days
        if (newTime % 30 === 0) {
          newState.availablePartTimeJobs = generateRandomJobs();
        }

        // Tốt nghiệp THCS và vào cấp 3 sau 360 ngày
        if (newTime === 360) {
          newState.education = 'Highschool';
          newState.lifestyle.foodLevel = 0; // Trở về cơm gia đình (10k)
          newState.history = [...prev.history, `[Ngày ${newTime}] Chúc mừng! Bạn đã tốt nghiệp Trung học cơ sở và vào học cấp 3.`].slice(-50);
          showNotification("Chúc mừng! Bạn đã tốt nghiệp Trung học cơ sở và vào cấp 3.");
        }

        // 2. Check current part time expiration
        if (prev.currentPartTime) {
          const ptElapsed = newTime - (prev.currentPartTime.startTime || 0);
          if (ptElapsed >= prev.currentPartTime.duration) {
            newState.currentPartTime = null;
            newState.history = [...prev.history, `[Ngày ${newTime}] Công việc "${prev.currentPartTime.name}" đã kết thúc/hết hợp đồng.`].slice(-50);
          }
        }

        // 3. Kiểm tra hoàn thành giáo dục
        if (prev.activeEducation) {
          const elapsed = newTime - prev.activeEducation.startTime;
          if (elapsed >= prev.activeEducation.duration) {
            newState.education = prev.activeEducation.level;
            newState.activeEducation = null;
            newState.history = [...prev.history, `[Ngày ${newTime}] Chúc mừng! Bạn đã tốt nghiệp cấp ${prev.activeEducation.level}.`].slice(-50);
          }
        }

        // 4. Kiểm tra hoàn thành học kỹ năng
        if (prev.activeLearning) {
          const elapsed = newTime - prev.activeLearning.startTime;
          if (elapsed >= prev.activeLearning.duration) {
            const skill = SKILLS.find(s => s.id === prev.activeLearning?.skillId);
            if (skill) {
              newState.skills = [...prev.skills, skill.id];
              newState.history = [...prev.history, `[Ngày ${newTime}] Bạn đã thành thạo kỹ năng: ${skill.name}.`].slice(-50);
            }
            newState.activeLearning = null;
          }
        }

        return newState;
      });
    }, TICK_INTERVAL);

    return () => clearInterval(interval);
  }, []);

  const startEducation = (type: 'Public' | 'Private') => {
    if (life.activeEducation) return;
    
    let nextEdu: EducationLevel = 'Highschool';
    if (life.education === 'JuniorHigh') nextEdu = 'Highschool';
    else if (life.education === 'Highschool') nextEdu = 'University';
    else if (life.education === 'University') nextEdu = 'PHD';

    if (life.education === 'PHD') return;
    
    const eduInfo = EDUCATION_TYPES[nextEdu][type];
    if (life.money < eduInfo.cost) {
      showNotification('Số dư không đủ để bắt đầu khóa học này!');
      return;
    }

    setLife(prev => ({
      ...prev,
      money: prev.money - eduInfo.cost,
      activeEducation: {
        level: nextEdu,
        type: type,
        startTime: prev.time,
        duration: eduInfo.duration
      },
      history: [...prev.history, `[Ngày ${prev.time}] Bắt đầu học ${nextEdu} (${type === 'Public' ? 'Công lập' : 'Dân lập'}).`].slice(-50)
    }));
  };

  const acceptPartTimeJob = (job: PartTimeJob) => {
    // Check required skill
    if (job.requiredSkill && !life.skills.includes(job.requiredSkill)) return;

    // Check required assets
    if (job.requiredAssetTypes) {
      for (const type of job.requiredAssetTypes) {
        if (!life.assets.some(a => a.type === type)) {
          showNotification(`Cần có ${type === 'Apparel' ? 'Trang phục' : type === 'Car' ? 'Phương tiện' : 'Chỗ ở'} phù hợp!`);
          return;
        }
      }
    }

    setLife(prev => ({
      ...prev,
      currentPartTime: { ...job, startTime: prev.time },
      history: [...prev.history, `[Ngày ${prev.time}] Nhận việc làm thêm: ${job.name}. Hợp đồng trong ${job.duration} ngày.`].slice(-50)
    }));
  };

  const quitPartTimeJob = () => {
    setLife(prev => ({
      ...prev,
      currentPartTime: null,
      history: [...prev.history, `[Ngày ${prev.time}] Đã nghỉ việc Freelancer.`].slice(-50)
    }));
  };

  const refreshBrokerJobs = () => {
    if (life.money < BROKER_FEE) {
      showNotification('Số dư không đủ để thuê môi giới!');
      return;
    }
    setLife(prev => ({
      ...prev,
      money: prev.money - BROKER_FEE,
      availablePartTimeJobs: generateRandomJobs(),
      history: [...prev.history, `[Ngày ${prev.time}] Đã thuê môi giới tìm việc mới (-${BROKER_FEE.toLocaleString()} VND).`].slice(-50)
    }));
  };

  const applyJob = (job: Career) => {
    // Kiểm tra cấp độ giáo dục
    const eduRanks: Record<EducationLevel, number> = { 'JuniorHigh': 0, 'Highschool': 1, 'University': 2, 'PHD': 3 };
    if (eduRanks[life.education] < eduRanks[job.requiredEducation]) return;

    // Kiểm tra kỹ năng yêu cầu
    if (job.requiredSkill && !life.skills.includes(job.requiredSkill)) return;

    // Kiểm tra tài sản yêu cầu
    if (job.requiredAssetTypes) {
      for (const type of job.requiredAssetTypes) {
        if (!life.assets.some(a => a.type === type)) {
          showNotification(`Cần có ${type === 'Apparel' ? 'Trang phục' : type === 'Car' ? 'Phương tiện' : 'Chỗ ở'} để đi làm!`);
          return;
        }
      }
    }

    setLife(prev => ({
      ...prev,
      currentJob: job,
      history: [...prev.history, `[Ngày ${prev.time}] Bắt đầu làm: ${job.name}.`]
    }));
  };

  const startLearningSkill = (skill: Skill) => {
    if (life.activeLearning || life.skills.includes(skill.id)) return;
    if (life.money < skill.cost) {
      showNotification('Số dư không đủ để học kỹ năng này!');
      return;
    }

    setLife(prev => ({
      ...prev,
      money: prev.money - skill.cost,
      activeLearning: {
        skillId: skill.id,
        startTime: prev.time,
        duration: skill.duration
      },
      history: [...prev.history, `[Ngày ${prev.time}] Bắt đầu học kỹ năng: ${skill.name}. Dự kiến mất ${skill.duration} ngày.`].slice(-50)
    }));
  };

  const buyAsset = (asset: LifeAsset) => {
    if (life.money < asset.price) {
      showNotification('Số dư không đủ để mua tài sản này!');
      return;
    }
    setLife(prev => ({
      ...prev,
      money: prev.money - asset.price,
      assets: [...prev.assets, asset],
      history: [...prev.history, `[Tháng ${prev.time}] Đã mua ${asset.name}.`]
    }));
  };

  const formatFullDate = (totalDays: number) => {
    const startDate = new Date(2026, 4, 1); // Start T5/2026
    const currentDate = new Date(startDate.getTime() + totalDays * 24 * 60 * 60 * 1000);
    
    return currentDate.toLocaleDateString('vi-VN', { 
      day: '2-digit',
      month: '2-digit', 
      year: 'numeric' 
    });
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-200 font-sans p-4 md:p-8">
      {/* Notification */}
      <AnimatePresence>
        {notification && (
          <motion.div 
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-8 left-1/2 -translate-x-1/2 z-50 bg-red-500 text-white px-8 py-4 rounded-2xl shadow-2xl font-black uppercase tracking-widest text-xs flex items-center gap-3 border border-red-400"
          >
            <div className="w-2 h-2 rounded-full bg-white animate-ping" />
            {notification}
          </motion.div>
        )}
      </AnimatePresence>
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Sticky Header & Nav Section */}
        <div className="sticky top-0 z-40 bg-[#0a0a0a]/90 backdrop-blur-md -mx-4 px-4 py-3 space-y-3 md:-mx-8 md:px-8 border-b border-white/5 transition-all">
          {/* Header Stats - Compact Version */}
          <header className="bg-zinc-900 border border-white/5 rounded-2xl p-4 flex items-center justify-between shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl -ml-16 -mt-16" />
            
            <div className="flex flex-col gap-1 relative z-10">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded bg-emerald-500/10 flex items-center justify-center">
                  <Wallet className="w-3 h-3 text-emerald-400" />
                </div>
                <div className="text-[9px] uppercase tracking-[0.2em] text-slate-500 font-bold">Số dư</div>
              </div>
              <div className="flex items-baseline gap-2">
                <h1 className="text-2xl font-black text-white font-mono tracking-tighter">
                  {life.money.toLocaleString()}
                </h1>
                <span className="text-emerald-500/40 font-black uppercase text-[8px] tracking-widest">VND</span>
              </div>
            </div>

            <div className="flex flex-col items-end gap-2 relative z-10 text-right">
              {/* Compact Date */}
              <div className="flex items-center gap-1.5 px-2 py-0.5 bg-white/5 border border-white/5 rounded-lg">
                <Clock className="w-3 h-3 text-slate-500" />
                <span className="text-[9px] font-bold text-slate-400 tabular-nums">
                  {formatFullDate(life.time)}
                </span>
              </div>
              {/* Cash Flow */}
              <div className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[9px] font-bold uppercase tracking-wider ${dailyStats.balance >= 0 ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'}`}>
                {dailyStats.balance >= 0 ? <ArrowUpRight className="w-2.5 h-2.5" /> : <ArrowDownRight className="w-2.5 h-2.5" />}
                {Math.abs(dailyStats.balance).toLocaleString()} / ngày
              </div>
            </div>
          </header>

          {/* Navigation Tabs - More Compact */}
          <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-hide">
            {[
              { id: 'overview', label: 'Tổng quan', icon: User },
              { id: 'career', label: 'Công việc', icon: Briefcase },
              { id: 'assets', label: 'Tài sản', icon: Home },
              { id: 'activities', label: 'Khác', icon: Sparkles },
            ].map(tab => (
              <button 
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap border ${
                  activeTab === tab.id 
                  ? 'bg-white text-black border-white shadow-lg' 
                  : 'bg-zinc-900 text-slate-400 border-white/5 hover:bg-white/5'
                }`}
              >
                <tab.icon className="w-3.5 h-3.5" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab content */}
        <AnimatePresence mode="wait">
          {activeTab === 'overview' && (
            <motion.div 
              key="overview"
              initial={{ opacity: 0, scale: 0.98 }} 
              animate={{ opacity: 1, scale: 1 }} 
              exit={{ opacity: 0, scale: 0.98 }} 
              className="space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Job Summary */}
                <div className="bg-zinc-900 border border-white/5 p-8 rounded-3xl relative overflow-hidden">
                  <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mb-6">Trạng thái công việc</h3>
                  
                  {!life.currentJob && !life.currentPartTime && (
                    <div className="text-slate-500 text-sm italic py-4">Hiện tại bạn đang thất nghiệp.</div>
                  )}

                  <div className="space-y-4">
                    {life.currentJob && (
                      <div className="flex items-center gap-4">
                         <div className="p-3 rounded-2xl bg-white/5 text-white">
                            <Briefcase className="w-6 h-6" />
                         </div>
                         <div>
                            <div className="font-bold text-white text-lg">{life.currentJob.name}</div>
                            <div className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest">
                               Lương chính: {life.currentJob.salary.toLocaleString()}đ / ngày
                            </div>
                         </div>
                      </div>
                    )}
                    
                    {life.currentPartTime && (
                       <div className={`flex items-center gap-4 ${life.currentJob ? 'pt-4 border-t border-white/5' : ''}`}>
                          <div className="p-3 rounded-2xl bg-orange-500/10 text-orange-400">
                             <Sparkles className="w-6 h-6" />
                          </div>
                          <div>
                             <div className="font-bold text-white text-sm">Freelance: {life.currentPartTime.name}</div>
                             <div className="text-[10px] text-orange-400 font-bold uppercase tracking-widest">
                                Thu nhập: {life.currentPartTime.salary.toLocaleString()}đ / ngày
                             </div>
                          </div>
                       </div>
                    )}

                    {life.time < 360 && (
                       <div className={`flex items-center gap-4 ${(life.currentJob || life.currentPartTime) ? 'pt-4 border-t border-white/5' : ''}`}>
                          <div className="p-3 rounded-2xl bg-blue-500/10 text-blue-400">
                             <Heart className="w-6 h-6" />
                          </div>
                          <div>
                             <div className="font-bold text-white text-sm">Trợ cấp gia đình</div>
                             <div className="text-[10px] text-blue-400 font-bold uppercase tracking-widest">
                                Thu nhập: 20,000đ / ngày
                             </div>
                          </div>
                       </div>
                    )}
                  </div>
                </div>

                {/* Education Summary */}
                <div className="bg-zinc-900 border border-white/5 p-8 rounded-3xl relative overflow-hidden">
                  <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mb-6">Đang học tập</h3>
                  <div className="space-y-6">
                    {life.activeEducation ? (
                      <div className="flex items-center gap-4">
                        <div className="p-3 rounded-2xl bg-blue-500/10 text-blue-400">
                           <GraduationCap className="w-6 h-6" />
                        </div>
                        <div>
                          <div className="text-[10px] text-blue-400 font-black uppercase mb-1">Đang học cấp bậc</div>
                          <div className="font-bold text-white text-sm">{life.activeEducation.level}</div>
                        </div>
                      </div>
                    ) : null}
                    
                    {life.activeLearning ? (
                      <div className="flex items-center gap-4">
                        <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-400">
                           <TrendingUp className="w-6 h-6" />
                        </div>
                        <div>
                          <div className="text-[10px] text-emerald-400 font-black uppercase mb-1">Đang học kỹ năng</div>
                          <div className="font-bold text-white text-sm">{SKILLS.find(s => s.id === life.activeLearning?.skillId)?.name}</div>
                        </div>
                      </div>
                    ) : null}

                    {!life.activeEducation && !life.activeLearning && (
                      <div className="text-slate-500 text-sm italic py-4">Hiện không tham gia học tập.</div>
                    )}
                  </div>
                </div>

                {/* Consumption Summary & Lifestyle Upgrades */}
                <div className="bg-zinc-900 border border-white/5 p-8 rounded-3xl col-span-1 md:col-span-2 space-y-8">
                  <div>
                    <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mb-6">Chi phí sinh hoạt & Đời sống</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="p-4 rounded-2xl bg-white/5">
                        <div className="text-[9px] text-slate-500 font-bold uppercase mb-1">Dịch vụ ăn uống</div>
                        <div className="text-sm font-bold text-white">{FOOD_LEVELS[life.lifestyle.foodLevel].name}</div>
                        <div className="text-[10px] text-slate-500">{(FOOD_LEVELS[life.lifestyle.foodLevel].cost).toLocaleString()}đ/ngày</div>
                      </div>
                      <div className="p-4 rounded-2xl bg-white/5">
                        <div className="text-[9px] text-slate-500 font-bold uppercase mb-1">Chỗ ở</div>
                        <div className="text-sm font-bold text-white">
                          {life.assets.some(a => a.type === 'House') ? 'Sở hữu nhà' : (life.lifestyle.hasBeenKickedOut ? 'Thuê phòng' : 'Ở với bố mẹ')}
                        </div>
                        <div className="text-[10px] text-slate-500">
                          {life.assets.some(a => a.type === 'House') ? 'Miễn phí' : (life.lifestyle.hasBeenKickedOut ? `${DAILY_CONSUMPTION.rent.toLocaleString()}đ/ngày` : 'Miễn phí')}
                        </div>
                      </div>
                      <div className="p-4 rounded-2xl bg-white/5">
                        <div className="text-[9px] text-slate-500 font-bold uppercase mb-1">Di chuyển</div>
                        <div className="text-sm font-bold text-white">
                          {life.assets.some(a => a.type === 'Car') ? 'Xe riêng' : 'Công cộng'}
                        </div>
                        <div className="text-[10px] text-slate-500">
                          {life.assets.some(a => a.type === 'Car') ? 'Phí bảo trì' : `${DAILY_CONSUMPTION.transport.toLocaleString()}đ/ngày`}
                        </div>
                      </div>
                      <div className="p-4 rounded-2xl bg-white/5">
                        <div className="text-[9px] text-slate-500 font-bold uppercase mb-1">Quần áo</div>
                        <div className="text-sm font-bold text-white">
                          {life.assets.some(a => a.type === 'Apparel') ? 'Có đồ đi làm' : 'Đồ mặc nhà'}
                        </div>
                        <div className="text-[10px] text-slate-500">Dòng vốn: 0đ</div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-white/5">
                    <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-4">Nâng cấp chất lượng bữa ăn</h4>
                    <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide">
                      {FOOD_LEVELS.map((level, idx) => (
                        <button
                          key={level.name}
                          onClick={() => {
                            if (level.requiredKickedOut && !life.lifestyle.hasBeenKickedOut) {
                              showNotification("Bạn đang ở với bố mẹ, không cần nâng cấp bữa ăn!");
                              return;
                            }
                            setLife(prev => ({
                              ...prev,
                              lifestyle: { ...prev.lifestyle, foodLevel: idx }
                            }));
                          }}
                          className={`flex-shrink-0 px-4 py-3 rounded-xl border transition-all text-left min-w-[160px] ${
                            life.lifestyle.foodLevel === idx
                            ? 'bg-emerald-500/10 border-emerald-500/50 text-emerald-400'
                            : 'bg-white/5 border-white/5 text-slate-400 hover:bg-white/10'
                          }`}
                        >
                          <div className="text-xs font-bold mb-1">{level.name}</div>
                          <div className="text-[10px] opacity-70">{(level.cost).toLocaleString()} VND / ngày</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/5 flex justify-between items-center text-[10px] font-black uppercase text-slate-400 tracking-widest">
                    <span>Tổng chi phí cứng:</span>
                    <span className="text-red-400">{dailyStats.consumption.toLocaleString()} VND / ngày</span>
                  </div>
                </div>
              </div>

              {/* Skills Overview */}
              <div className="bg-zinc-900 border border-white/5 p-8 rounded-3xl">
                <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mb-6">Kỹ năng hiện có</h3>
                <div className="flex flex-wrap gap-2">
                  {life.skills.length > 0 ? life.skills.map(skillId => {
                    const skill = SKILLS.find(s => s.id === skillId);
                    return (
                      <div key={skillId} className="px-4 py-2 rounded-xl bg-white/5 border border-white/5 text-emerald-400 text-xs font-bold">
                        {skill?.name}
                      </div>
                    )
                  }) : (
                    <span className="text-slate-600 text-sm italic">Chưa có kỹ năng chuyên môn.</span>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'career' && (
            <motion.div 
              key="career"
              initial={{ opacity: 0, scale: 0.98 }} 
              animate={{ opacity: 1, scale: 1 }} 
              exit={{ opacity: 0, scale: 0.98 }} 
              className="space-y-6"
            >
              <div className="bg-zinc-900 border border-white/5 rounded-3xl p-8">
                <div className="flex justify-between items-center mb-8">
                  <h2 className="text-xl font-bold text-white tracking-tight">Trung tâm sự nghiệp</h2>
                  <div className="px-4 py-2 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-xl text-xs font-black uppercase tracking-wider">
                    {life.education === 'JuniorHigh' ? 'Học sinh THCS' : 
                     life.education === 'Highschool' ? 'Cấp 3' : 
                     life.education === 'University' ? 'Đại học' : 'Tiến sĩ'}
                  </div>
                </div>

                {/* Phần việc làm */}
                <div className="grid gap-6 mb-10">
                   {/* Công việc chính */}
                   <div className="space-y-4">
                      <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] pl-2">Công việc chính thức</h3>
                      {life.currentJob ? (
                        <div className="bg-gradient-to-br from-emerald-500/10 to-blue-500/10 border border-white/10 p-8 rounded-3xl flex flex-wrap justify-between items-center shadow-inner">
                          <div>
                            <div className="text-[10px] text-emerald-400 font-black uppercase tracking-widest mb-2">Vị trí hiện tại</div>
                            <div className="text-3xl font-black text-white tracking-tighter">{life.currentJob.name}</div>
                          </div>
                          <div className="text-right">
                            <div className="text-[10px] text-slate-500 uppercase font-black tracking-widest mb-2">Lương ngày</div>
                            <div className="text-2xl font-mono font-black text-white">{(life.currentJob.salary).toLocaleString()} <span className="text-xs">VND</span></div>
                          </div>
                        </div>
                      ) : (
                        <div className="bg-white/5 border border-dashed border-white/10 p-8 rounded-3xl text-center">
                          <p className="text-slate-500 font-medium italic text-sm">Bạn chưa có công việc chính thức.</p>
                        </div>
                      )}
                   </div>

                   {/* Công việc Freelancer */}
                   <div className="space-y-4">
                      <div className="flex justify-between items-center pl-2">
                        <div className="flex flex-col items-start gap-1">
                          <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Cơ hội Freelancer</h3>
                          <div className="text-[9px] font-bold text-emerald-500/60 uppercase tracking-tighter">
                            Làm mới tự động sau {30 - (life.time % 30)} ngày
                          </div>
                        </div>
                        <button 
                          onClick={refreshBrokerJobs}
                          disabled={life.money < BROKER_FEE}
                          className="flex items-center gap-2 px-4 py-1.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-black uppercase tracking-wider hover:bg-indigo-500/20 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <Sparkles className="w-3 h-3" />
                          Thuê môi giới ({BROKER_FEE.toLocaleString()}đ)
                        </button>
                      </div>
                      
                      {/* Đang làm */}
                      {life.currentPartTime && (
                        <div className="p-6 rounded-3xl border bg-orange-500/10 border-orange-500/30 flex items-center justify-between gap-6">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                               <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
                               <div className="font-bold text-lg text-white">{life.currentPartTime.name}</div>
                            </div>
                            <div className="text-[10px] text-orange-400 font-bold uppercase">
                               Lương: {life.currentPartTime.salary.toLocaleString()} VND / ngày • Còn lại: {life.currentPartTime.duration - (life.time - (life.currentPartTime.startTime || 0))} ngày
                            </div>
                          </div>
                          <button 
                            onClick={quitPartTimeJob}
                            className="px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest bg-orange-500 text-white transition-all hover:scale-105"
                          >
                            Nghỉ việc
                          </button>
                        </div>
                      )}

                      {/* Danh sách Freelancer mới */}
                      <div className="grid gap-3">
                        {life.availablePartTimeJobs.map(job => (
                          <div key={job.id} className="p-5 rounded-2xl border border-white/5 bg-white/5 flex items-center justify-between gap-4">
                            <div>
                               <div className="font-bold text-white text-sm">{job.name}</div>
                               <div className="text-[10px] text-slate-500 font-medium uppercase mt-1 flex flex-wrap gap-x-3 gap-y-1">
                                  <span>{job.salary.toLocaleString()} VND / ngày • {job.duration} ngày</span>
                                  {job.requiredSkill && <span className={life.skills.includes(job.requiredSkill) ? 'text-emerald-500' : 'text-red-400'}>Cần: {SKILLS.find(s => s.id === job.requiredSkill)?.name}</span>}
                                  {job.requiredAssetTypes?.map(type => (
                                    <span key={type} className={life.assets.some(a => a.type === type) ? 'text-emerald-500' : 'text-orange-400'}>
                                      Cần: {type === 'Apparel' ? 'Trang phục' : type === 'Car' ? 'Xe' : 'Nhà'}
                                    </span>
                                  ))}
                               </div>
                            </div>
                            <button 
                              onClick={() => acceptPartTimeJob(job)}
                              disabled={life.currentPartTime !== null || (job.requiredSkill ? !life.skills.includes(job.requiredSkill) : false)}
                              className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                                (life.currentPartTime || (job.requiredSkill && !life.skills.includes(job.requiredSkill)))
                                ? 'bg-white/5 text-slate-600 cursor-not-allowed' 
                                : 'bg-white text-black hover:scale-105 active:scale-95'
                              }`}
                            >
                              {life.currentPartTime ? 'Đang làm việc khác' : (job.requiredSkill && !life.skills.includes(job.requiredSkill)) ? 'Thiếu kỹ năng' : 'Nhận việc'}
                            </button>
                          </div>
                        ))}
                      </div>
                   </div>
                </div>

                {/* Quản lý kỹ năng */}
                <div className="mt-12 pt-12 border-t border-white/5 space-y-6">
                   <div className="flex justify-between items-center mb-6 pl-2">
                      <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Kỹ năng chuyên môn</h3>
                      <div className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest">{life.skills.length} kỹ năng đã học</div>
                   </div>

                   {/* Đang học kỹ năng */}
                   {life.activeLearning && (
                      <div className="bg-emerald-500/5 border border-emerald-500/20 p-8 rounded-3xl mb-6">
                         <div className="flex justify-between items-center mb-4">
                            <div>
                               <div className="text-[10px] text-emerald-400 font-black uppercase tracking-widest mb-1">Đang nghiên cứu</div>
                               <div className="text-2xl font-black text-white">{SKILLS.find(s => s.id === life.activeLearning?.skillId)?.name}</div>
                            </div>
                            <div className="text-right">
                               <TrendingUp className="w-8 h-8 text-emerald-500 mb-1 ml-auto" />
                               <div className="text-[10px] text-slate-500 font-bold uppercase">{(life.activeLearning.duration - (life.time - life.activeLearning.startTime))} ngày còn lại</div>
                            </div>
                         </div>
                         <div className="bg-white/5 h-2 rounded-full overflow-hidden">
                            <motion.div 
                             className="h-full bg-emerald-500"
                             initial={{ width: 0 }}
                             animate={{ width: `${((life.time - life.activeLearning.startTime) / life.activeLearning.duration) * 100}%` }}
                            />
                         </div>
                      </div>
                   )}

                   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {SKILLS.map(skill => {
                        const isLearned = life.skills.includes(skill.id);
                        const isLearning = life.activeLearning?.skillId === skill.id;
                        
                        return (
                          <button 
                            key={skill.id}
                            onClick={() => startLearningSkill(skill)}
                            disabled={isLearned || life.activeLearning !== null}
                            className={`p-5 rounded-2xl border text-left transition-all ${
                              isLearned ? 'bg-emerald-500/10 border-emerald-500/20' : 
                              isLearning ? 'bg-white/5 border-emerald-500/40' :
                              'bg-white/5 border-white/5 hover:bg-white/10'
                            }`}
                          >
                             <div className="font-bold text-white text-sm mb-1 flex items-center justify-between">
                                {skill.name}
                                {isLearned && <div className="w-2 h-2 rounded-full bg-emerald-500" />}
                             </div>
                             <div className="text-[10px] text-slate-500 uppercase font-black tracking-widest">
                                {isLearned ? 'Đã thành thạo' : `${skill.cost.toLocaleString()} VND • ${skill.duration} ngày`}
                             </div>
                          </button>
                        );
                      })}
                   </div>
                </div>

                {/* Quản lý giáo dục */}
                <div className="mt-12 pt-12 border-t border-white/5 space-y-6">
                   <div className="flex justify-between items-center mb-6 pl-2">
                      <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Giáo dục & Đào tạo</h3>
                      <div className="text-[10px] text-blue-400 font-bold uppercase tracking-widest">
                        {life.education === 'JuniorHigh' ? 'TRUNG HỌC CƠ SỞ' : 
                         life.education === 'Highschool' ? 'CẤP 3 (THPT)' : 
                         life.education === 'University' ? 'ĐẠI HỌC' : 'TIẾN SĨ'}
                      </div>
                   </div>
                   
                   {life.activeEducation ? (
                     <div className="bg-blue-500/5 border border-blue-500/20 p-8 rounded-3xl">
                        <div className="flex justify-between items-center mb-4">
                           <div>
                              <div className="text-[10px] text-blue-400 font-black uppercase tracking-widest mb-1">Đang theo học</div>
                              <div className="text-2xl font-black text-white">{life.activeEducation.level} ({life.activeEducation.type === 'Public' ? 'Công lập' : 'Tư thục'})</div>
                           </div>
                           <div className="text-right">
                              <GraduationCap className="w-8 h-8 text-blue-500 mb-1 ml-auto" />
                              <div className="text-[10px] text-slate-500 font-bold uppercase">{(life.activeEducation.duration - (life.time - life.activeEducation.startTime))} ngày còn lại</div>
                           </div>
                        </div>
                        <div className="bg-white/5 h-2 rounded-full overflow-hidden">
                           <motion.div 
                            className="h-full bg-blue-500"
                            initial={{ width: 0 }}
                            animate={{ width: `${((life.time - life.activeEducation.startTime) / life.activeEducation.duration) * 100}%` }}
                           />
                        </div>
                     </div>
                   ) : life.education !== 'PHD' ? (
                     <div className="grid md:grid-cols-2 gap-4">
                        <button 
                          onClick={() => startEducation('Public')}
                          className="group relative p-6 bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/10 rounded-3xl text-left transition-all"
                        >
                          <div className="flex items-center gap-3 mb-4">
                            <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center">
                              <GraduationCap className="w-6 h-6 text-blue-400" />
                            </div>
                            <span className="text-white font-black text-lg">Trường Công</span>
                          </div>
                          <div className="text-[10px] text-slate-500 uppercase font-black tracking-widest mb-3">Phí nhập học: {EDUCATION_TYPES[
                            life.education === 'JuniorHigh' ? 'Highschool' : life.education === 'Highschool' ? 'University' : 'PHD'
                          ].Public.cost.toLocaleString()} VND</div>
                          <div className="text-xs text-slate-400 italic">"Học phí thấp, thời gian đào tạo tiêu chuẩn."</div>
                        </button>

                        <button 
                          onClick={() => startEducation('Private')}
                          className="group relative p-6 bg-gradient-to-br from-blue-600/20 to-indigo-600/20 border border-blue-500/30 hover:border-blue-500/50 rounded-3xl text-left transition-all"
                        >
                          <div className="flex items-center gap-3 mb-4">
                            <div className="w-10 h-10 rounded-xl bg-blue-500 flex items-center justify-center">
                              <Sparkles className="w-6 h-6 text-white" />
                            </div>
                            <span className="text-white font-black text-lg">Trường Tư</span>
                          </div>
                          <div className="text-[10px] text-blue-400 uppercase font-black tracking-widest mb-3">Phí nhập học: {EDUCATION_TYPES[
                            life.education === 'JuniorHigh' ? 'Highschool' : life.education === 'Highschool' ? 'University' : 'PHD'
                          ].Private.cost.toLocaleString()} VND</div>
                          <div className="text-xs text-slate-400 italic">"Môi trường tốt hơn, nhiều đặc quyền."</div>
                        </button>
                     </div>
                   ) : (
                     <div className="p-8 bg-zinc-800/30 rounded-3xl text-center italic text-slate-500">
                        Bạn đã đạt trình độ học thuật cao nhất.
                     </div>
                   )}
                </div>

                <div className="mt-12 pt-12 border-t border-white/5">
                  <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mb-6 pl-2">Thị trường lao động chính thức</h3>
                  <div className="grid gap-4">
                  {JOBS.map(job => {
                    const eduRanks: Record<EducationLevel, number> = { 'JuniorHigh': 0, 'Highschool': 1, 'University': 2, 'PHD': 3 };
                    const isQualified = eduRanks[life.education] >= eduRanks[job.requiredEducation];
                    const isCurrent = life.currentJob?.id === job.id;

                    return (
                      <div key={job.id} className={`group p-6 rounded-3xl border transition-all flex flex-wrap items-center justify-between gap-6 ${
                        isCurrent ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-white/5 border-white/5 hover:bg-white/10'
                      }`}>
                        <div>
                          <div className={`font-bold text-lg ${isCurrent ? 'text-emerald-400' : 'text-white'}`}>{job.name}</div>
                          <div className="flex items-center gap-3 mt-1">
                            <span className={`text-[10px] uppercase font-bold ${isQualified ? 'text-slate-500' : 'text-red-400'}`}>
                               Yêu cầu: {job.requiredEducation} {job.requiredSkill && ` + ${SKILLS.find(s => s.id === job.requiredSkill)?.name}`}
                            </span>
                            {job.requiredAssetTypes?.map(type => (
                              <span key={type} className={`text-[10px] uppercase font-bold ${life.assets.some(a => a.type === type) ? 'text-slate-500' : 'text-orange-400'}`}>
                                + {type === 'Apparel' ? 'Trang phục' : type === 'Car' ? 'Xe' : 'Nhà'}
                              </span>
                            ))}
                            <span className="w-1 h-1 rounded-full bg-slate-700" />
                            <span className="text-[10px] text-emerald-500/70 font-bold">{(job.salary).toLocaleString()} VND / ngày</span>
                          </div>
                        </div>
                        <button 
                          onClick={() => applyJob(job)}
                          disabled={isCurrent || !isQualified || (job.requiredSkill ? !life.skills.includes(job.requiredSkill) : false)}
                          className={`px-8 py-3 rounded-2xl text-xs font-black uppercase tracking-widest transition-all ${
                            isCurrent ? 'bg-emerald-500 text-black' :
                            (isQualified && (!job.requiredSkill || life.skills.includes(job.requiredSkill))) ? 'bg-white text-black hover:scale-105 active:scale-95' : 'bg-white/5 text-slate-600 cursor-not-allowed'
                          }`}
                        >
                          {isCurrent ? 'Đang làm' : (isQualified && (!job.requiredSkill || life.skills.includes(job.requiredSkill))) ? 'Ứng tuyển' : !isQualified ? 'Cần bằng' : 'Cần kỹ năng'}
                        </button>
                      </div>
                    );
                  })}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'assets' && (
            <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }} className="space-y-6">
              <div className="bg-zinc-900 border border-white/5 rounded-3xl p-8">
                <h2 className="text-xl font-bold text-white mb-8">Danh mục tài sản</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {ASSETS_MARKET.map(asset => (
                    <div key={asset.id} className="bg-white/5 border border-white/5 p-6 rounded-3xl hover:bg-white/10 transition-all border-b-4 border-b-transparent hover:border-b-emerald-500">
                      <div className="flex justify-between items-start mb-6">
                        <div>
                          <div className="font-black text-xl text-white tracking-tighter">{asset.name}</div>
                          <div className="text-[10px] text-slate-500 uppercase font-black tracking-widest mt-1">{asset.type === 'House' ? 'Bất động sản' : 'Phương tiện'}</div>
                        </div>
                        <div className="text-emerald-400 font-mono font-black text-lg">{asset.price.toLocaleString()}</div>
                      </div>
                      <div className="flex items-center justify-between mb-6 text-[10px] font-black uppercase text-slate-500 tracking-wider">
                        <span>Phí duy trì ngày</span>
                        <span className="text-red-400">{asset.monthlyCost.toLocaleString()} VND</span>
                      </div>
                      <button 
                        onClick={() => buyAsset(asset)}
                        disabled={life.money < asset.price}
                        className={`w-full py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] transition-all ${
                          life.money >= asset.price 
                          ? 'bg-emerald-600 text-white hover:bg-emerald-500 shadow-lg shadow-emerald-500/20' 
                          : 'bg-white/5 text-slate-600 cursor-not-allowed'
                        }`}
                      >
                        Mua sắm
                      </button>
                    </div>
                  ))}
                </div>

                <div className="mt-12 pt-12 border-t border-white/5">
                  <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mb-6 pl-2">Sở hữu cá nhân ({life.assets.length})</h3>
                  {life.assets.length === 0 ? (
                    <div className="p-10 border border-dashed border-white/5 rounded-3xl text-center text-slate-600 italic text-sm">
                      Bạn chưa sở hữu tài sản giá trị nào.
                    </div>
                  ) : (
                    <div className="grid gap-3">
                    {life.assets.map((asset, i) => (
                      <div key={i} className="flex items-center justify-between p-5 bg-white/5 border border-white/5 rounded-2xl group hover:border-white/20 transition-all">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                            {asset.type === 'House' ? <Home className="w-5 h-5 text-blue-400" /> : <TrendingUp className="w-5 h-5 text-emerald-400" />}
                          </div>
                          <span className="text-white font-bold">{asset.name}</span>
                        </div>
                        <span className="text-[10px] text-red-400/70 font-black uppercase bg-red-400/5 px-3 py-1.5 rounded-lg">-{asset.monthlyCost.toLocaleString()} VND / ngày</span>
                      </div>
                    ))}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'activities' && (
            <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }} className="space-y-6">
              <div className="bg-zinc-900 border border-white/5 rounded-3xl p-8 text-center py-20">
                <Sparkles className="w-16 h-16 text-slate-700 mx-auto mb-6" />
                <h2 className="text-2xl font-black text-white tracking-tighter mb-2">Nghỉ ngơi & Thư giãn</h2>
                <p className="text-slate-500 max-w-sm mx-auto text-sm leading-relaxed mb-10">
                  Phần này đang được thiết kế lại để phù hợp với chế độ thời gian thực. Hãy tập trung xây dựng sự nghiệp và tài sản của bạn!
                </p>
                <div className="flex justify-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 animate-pulse" />
                  <div className="w-12 h-12 rounded-2xl bg-white/5 animate-pulse delay-75" />
                  <div className="w-12 h-12 rounded-2xl bg-white/5 animate-pulse delay-150" />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer info */}
        <footer className="text-center py-12">
            <p className="text-[10px] text-slate-700 uppercase font-black tracking-[0.4em] mb-4">Hành Trình Cuộc Đời v2.0 • Real-Time Engine</p>
            <div className="flex justify-center gap-6 opacity-30">
               <div className="w-1 h-1 rounded-full bg-slate-500" />
               <div className="w-1 h-1 rounded-full bg-emerald-500" />
               <div className="w-1 h-1 rounded-full bg-slate-500" />
            </div>
        </footer>
      </div>
    </div>
  );
}
