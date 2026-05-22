import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bell } from 'lucide-react';
import { useGame } from '../../contexts/GameContext';

const Notification: React.FC = () => {
  const { notification } = useGame();

  return (
    <AnimatePresence>
      {notification && (
        <motion.div
          initial={{ opacity: 0, y: -50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.95 }}
          className="fixed top-[calc(1.5rem+env(safe-area-inset-top,0px))] sm:top-6 left-1/2 -translate-x-1/2 z-[200] w-[calc(100%-32px)] sm:w-full max-w-sm pointer-events-none"
        >
          <div className="bg-zinc-900/90 border border-white/10 rounded-2xl p-4 flex items-center gap-4 shadow-2xl backdrop-blur-2xl relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400 flex-shrink-0 shadow-inner border border-blue-500/20">
              <Bell className="w-5 h-5" />
            </div>
            <div className="flex-1 relative z-10">
              <p className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-500 mb-1">Thông báo hệ thống</p>
              <p className="text-xs sm:text-sm font-bold text-white leading-tight tracking-tight">{notification}</p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Notification;
