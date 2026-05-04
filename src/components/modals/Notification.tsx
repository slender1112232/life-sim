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
          <div className="bg-[#1a1a1a] border border-white/10 rounded-2xl p-4 flex items-center gap-4 shadow-2xl shadow-black/50 backdrop-blur-xl">
            <div className="w-10 h-10 rounded-xl bg-primary-500/20 flex items-center justify-center text-primary-400 flex-shrink-0">
              <Bell className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 mb-0.5">Thông báo hệ thống</p>
              <p className="text-xs font-bold text-white leading-tight">{notification}</p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Notification;
