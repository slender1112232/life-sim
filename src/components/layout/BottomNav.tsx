import React from 'react';
import { User, Briefcase, GraduationCap, Sparkles, ShoppingBag, BookOpen } from 'lucide-react';
import { useGame } from '../../contexts/GameContext';

const BottomNav: React.FC = () => {
  const { life, activeTab, setActiveTab } = useGame();

  const tabs = [
    { id: 'overview', label: 'Tổng quan', icon: User },
    { 
      id: 'activities', 
      label: 'Học', 
      icon: GraduationCap, 
      notify: life.activeEducation?.status === 'ready_for_exam' || 
              life.activeEducation?.status === 'failed_exam' || 
              life.activeEducation?.status === 'awaiting_tuition' || 
              (life.examState && !life.examState.isExamining),
      notifyType: 'critical' 
    },
    { 
      id: 'career', 
      label: 'Nghề', 
      icon: Briefcase, 
      notify: (life.pendingJobApplication?.status === 'interview_ready') || (!life.currentPartTime),
      notifyType: life.pendingJobApplication?.status === 'interview_ready' ? 'critical' : (!life.currentJob && !life.currentPartTime) ? 'warning' : 'info'
    },
    { 
      id: 'library', 
      label: 'Sách', 
      icon: Sparkles, 
      notify: life.activeLearning?.status === 'ready_for_exam' || life.activeLearning?.status === 'failed_exam',
      notifyType: 'critical' 
    },
    { id: 'assets', label: 'Tài sản', icon: ShoppingBag },
    { id: 'wiki', label: 'Wiki', icon: BookOpen },
  ];

  return (
    <>
      {/* Desktop horizontal tabs (hidden on mobile) */}
      <div className="hidden sm:flex gap-1.5 overflow-x-auto pb-1 scrollbar-hide px-6 py-2 flex-shrink-0">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center gap-2 px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap border ${activeTab === tab.id
                ? 'bg-white text-black border-white shadow-xl shadow-white/5 scale-105 z-10'
                : tab.notify
                  ? tab.notifyType === 'critical'
                    ? 'bg-red-500/10 text-red-400 border-red-500/30 animate-pulse'
                    : tab.notifyType === 'warning'
                      ? 'bg-amber-500/10 text-amber-500 border-amber-500/30 animate-pulse'
                      : 'bg-blue-500/10 text-blue-400 border-blue-500/30 animate-pulse'
                  : 'bg-white/5 text-slate-400 border-white/5 hover:bg-white/10 hover:text-slate-200 backdrop-blur-md'
              }`}
          >
            <tab.icon className="w-3.5 h-3.5" />
            {tab.label === 'Học' ? 'Học tập' : tab.label === 'Nghề' ? 'Sự nghiệp' : tab.label === 'Sách' ? 'Thư viện' : tab.label}
          </button>
        ))}
      </div>

      {/* Bottom Navigation Bar - Mobile Game Style */}
      <div className="game-bottom-nav flex-shrink-0 bg-black/40 backdrop-blur-2xl border-t border-white/10 px-1 pt-1 pb-1 sm:hidden z-50">
        <div className="flex justify-around items-center">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex flex-col items-center gap-0.5 px-1 py-1 rounded-lg transition-all min-w-[40px] relative ${activeTab === tab.id
                  ? 'text-white'
                  : tab.notify
                    ? tab.notifyType === 'critical' 
                      ? 'text-red-500 animate-pulse' 
                      : tab.notifyType === 'warning'
                        ? 'text-amber-500 animate-pulse'
                        : 'text-blue-500 animate-pulse'
                    : 'text-slate-600'
                }`}
            >
              <tab.icon className={`w-3.5 h-3.5 ${activeTab === tab.id ? 'text-primary-400' : tab.notify ? (tab.notifyType === 'critical' ? 'text-red-500' : tab.notifyType === 'warning' ? 'text-amber-500' : 'text-blue-500') : ''}`} />
              <span className={`text-[7px] font-bold leading-none mt-0.5 ${activeTab === tab.id ? 'text-primary-400' : tab.notify ? (tab.notifyType === 'critical' ? 'text-red-500' : tab.notifyType === 'warning' ? 'text-amber-500' : 'text-blue-500') : ''}`}>{tab.label}</span>
              {activeTab === tab.id && <div className="w-1 h-1 rounded-full bg-primary-400 mt-0.5" />}
              {tab.notify && activeTab !== tab.id && (
                <div className={`absolute top-1 right-1 w-1.5 h-1.5 rounded-full shadow-[0_0_5px_rgba(0,0,0,0.5)] ${
                  tab.notifyType === 'critical' ? 'bg-red-500' : tab.notifyType === 'warning' ? 'bg-amber-500' : 'bg-blue-500'
                }`} />
              )}
            </button>
          ))}
        </div>
      </div>
    </>
  );
};

export default BottomNav;
