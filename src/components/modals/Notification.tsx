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
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          className="fixed bottom-24 left-1/2 -translate-x-1/2 z-[200] w-[calc(100%-48px)] max-w-md pointer-events-none"
        >
          <div className="bg-zinc-900/60 border border-white/10 rounded-2xl sm:rounded-3xl p-4 sm:p-5 flex items-center gap-4 shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-2xl relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-blue-500/20 flex items-center justify-center text-blue-400 flex-shrink-0 shadow-inner border border-blue-500/20">
              <Bell className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div className="flex-1 relative z-10">
              <p className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 mb-1">Thông báo hệ thống</p>
              <p className="text-xs sm:text-sm font-bold text-white leading-tight tracking-tight">{notification}</p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Notification;
