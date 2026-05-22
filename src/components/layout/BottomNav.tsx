import React from 'react';
import { User, Briefcase, GraduationCap, ShoppingBag, Building2 } from 'lucide-react';
import { useGame } from '../../contexts/GameContext';

const BottomNav: React.FC = () => {
  const { life, activeTab, setActiveTab } = useGame();

  const tabs = [
    { id: 'overview', label: 'Tổng quan', icon: User },
    { 
      id: 'activities', 
      label: 'Học tập', 
      icon: GraduationCap, 
      notify: life.activeEducation?.status === 'ready_for_exam' || 
              life.activeEducation?.status === 'failed_exam' || 
              life.activeEducation?.status === 'awaiting_tuition' || 
              (life.examState && !life.examState.isExamining) ||
              life.activeLearning?.status === 'ready_for_exam' || 
              life.activeLearning?.status === 'failed_exam',
      notifyType: 'critical' 
    },
    { 
      id: 'career', 
      label: 'Sự nghiệp', 
      icon: Briefcase, 
      notify: (life.pendingJobApplication?.status === 'interview_ready') || (!life.currentPartTime),
      notifyType: life.pendingJobApplication?.status === 'interview_ready' ? 'critical' : (!life.currentJob && !life.currentPartTime) ? 'warning' : 'info'
    },
    { id: 'assets', label: 'Tài sản', icon: ShoppingBag },
    {
      id: 'realEstate',
      label: 'BĐS',
      icon: Building2,
      notify: life.assets.some(asset => asset.type === 'House' && !!asset.rentalOffer),
      notifyType: 'info'
    },
  ];

  return (
    <>
      {/* Desktop horizontal tabs (hidden on mobile) */}
      <div className="hidden sm:flex gap-2 overflow-x-auto pb-1 scrollbar-hide px-6 py-2 flex-shrink-0">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center gap-2.5 px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all whitespace-nowrap border ${
              activeTab === tab.id
                ? 'bg-white text-black border-white shadow-xl shadow-white/5 scale-102 z-10'
                : tab.notify
                  ? tab.notifyType === 'critical'
                    ? 'bg-red-500/10 text-red-400 border-red-500/30'
                    : tab.notifyType === 'warning'
                      ? 'bg-amber-500/10 text-amber-500 border-amber-500/30'
                      : 'bg-blue-500/10 text-blue-400 border-blue-500/30'
                  : 'bg-white/5 text-slate-400 border-white/5 hover:bg-white/10 hover:text-slate-200'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>


      {/* Bottom Navigation Bar - Material Design 3 Style */}
      <div className="game-bottom-nav flex-shrink-0 bg-zinc-950/95 border-t border-white/5 px-2 pt-2 pb-safe sm:hidden z-50">
        <div className="flex justify-around items-center h-16">
          {tabs.map(tab => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className="flex-1 flex flex-col items-center justify-center h-full transition-all relative"
                style={{ minHeight: '48px' }}
              >
                {/* MD3 Active Indicator Pill container */}
                <div className={`relative px-4 py-1.5 rounded-full transition-all duration-200 ${
                  isActive 
                    ? 'bg-primary-500/15 text-primary-400 scale-105' 
                    : 'text-slate-400 hover:bg-white/5'
                }`}>
                  <tab.icon className={`w-5.5 h-5.5 transition-transform active:scale-95 ${
                    isActive 
                      ? 'text-primary-400' 
                      : tab.notify 
                        ? (tab.notifyType === 'critical' ? 'text-red-400 animate-pulse' : tab.notifyType === 'warning' ? 'text-amber-400' : 'text-blue-400') 
                        : 'text-slate-400'
                  }`} />
                  
                  {/* Notification Dot */}
                  {tab.notify && !isActive && (
                    <div className={`absolute top-0.5 right-1.5 w-2 h-2 rounded-full border border-zinc-950 ${
                      tab.notifyType === 'critical' ? 'bg-red-500' : tab.notifyType === 'warning' ? 'bg-amber-500' : 'bg-blue-500'
                    }`} />
                  )}
                </div>

                {/* Tab Label */}
                <span className={`text-[11px] font-black tracking-tight mt-1 transition-colors ${
                  isActive 
                    ? 'text-primary-400' 
                    : tab.notify 
                      ? (tab.notifyType === 'critical' ? 'text-red-400' : tab.notifyType === 'warning' ? 'text-amber-400' : 'text-blue-400') 
                      : 'text-slate-400'
                }`}>
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default BottomNav;
