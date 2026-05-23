import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useGame } from './contexts/GameContext';

// Layout components
import BottomNav from './components/layout/BottomNav';

// Tab components
import OverviewTab from './components/tabs/OverviewTab';
import CareerTab from './components/tabs/CareerTab';
import EducationTab from './components/tabs/EducationTab';
import AssetsTab from './components/tabs/AssetsTab';
import RealEstateTab from './components/tabs/RealEstateTab';
import WikiTab from './components/tabs/WikiTab';

// Modal components
import RetirementModal from './components/modals/RetirementModal';
import GameOverModal from './components/modals/GameOverModal';
import EventModal from './components/modals/EventModal';
import InterviewModal from './components/modals/InterviewModal';
import ExamModal from './components/modals/ExamModal';
import Notification from './components/modals/Notification';
import StartMenu from './components/modals/StartMenu';
import ConfirmDialog from './components/modals/ConfirmDialog';

export default function App() {
  const { 
    gamePhase, 
    activeTab, 
    scrollContainerRef,
    expandedCareerSection,
    expandedAssetsSection,
    expandedRealEstateSection
  } = useGame();

  const [isWikiOpen, setIsWikiOpen] = useState(false);

  const isSubviewOpen = 
    isWikiOpen ||
    (activeTab === 'career' && expandedCareerSection !== 'none') ||
    (activeTab === 'assets' && expandedAssetsSection !== 'none') ||
    (activeTab === 'realEstate' && expandedRealEstateSection !== 'none');

  return (
    <div className="min-h-screen bg-[#050505] text-slate-200 font-sans selection:bg-primary-500 selection:text-white relative overflow-hidden">
      {/* Global Ambient Background - Hidden on Mobile to prevent sharp circles without blur */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden hidden sm:block">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary-500/10 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-500/10 blur-[120px] rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      {/* Global Modals & Overlays */}
      <RetirementModal />
      <GameOverModal />
      <EventModal />
      <InterviewModal />
      <ExamModal />
      <Notification />
      <ConfirmDialog />
      
      {/* Wiki Modal */}
      <AnimatePresence>
        {isWikiOpen && <WikiTab onClose={() => setIsWikiOpen(false)} />}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {gamePhase === 'menu' ? (
          <StartMenu key="menu" />
        ) : (
          <motion.div 
            key="game"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="game-shell max-w-4xl mx-auto flex flex-col h-dvh overflow-hidden"
            style={{ height: '100dvh' }}
          >
            {/* Desktop Navigation — sticky top on desktop */}
            {!isSubviewOpen && (
              <div className="hidden sm:block sticky top-0 z-30 bg-[#050505]/90 backdrop-blur-sm border-b border-white/5">
                 <BottomNav />
              </div>
            )}

            {/* Main Content Area */}
            <div
              ref={scrollContainerRef}
              className="game-content flex-1 overflow-y-auto px-3 py-3 md:px-6 md:py-4 pb-20 sm:pb-4"
            >
              <AnimatePresence mode="wait">
                {activeTab === 'overview' && (
                  <OverviewTab 
                    key="overview" 
                    onOpenWiki={() => setIsWikiOpen(true)}
                    isWikiOpen={isWikiOpen}
                  />
                )}
                {activeTab === 'activities' && <EducationTab key="activities" />}
                {activeTab === 'career' && <CareerTab key="career" />}
                {activeTab === 'assets' && <AssetsTab key="assets" />}
                {activeTab === 'realEstate' && <RealEstateTab key="realEstate" />}
              </AnimatePresence>
            </div>

            {/* Mobile Navigation (Bottom) */}
            {!isSubviewOpen && (
              <div className="sm:hidden">
                <BottomNav />
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
