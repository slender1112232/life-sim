import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Briefcase } from 'lucide-react';
import { useGame } from '../../contexts/GameContext';

const ConfirmDialog: React.FC = () => {
  const { confirmDialog, setConfirmDialog } = useGame();

  if (!confirmDialog) return null;

  return (
    <AnimatePresence>
      {confirmDialog && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[110] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ type: "spring", damping: 25, stiffness: 350 }}
            className="max-w-sm w-full bg-zinc-900/90 border border-white/20 rounded-[32px] overflow-hidden shadow-2xl"
          >
            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-primary-500/10 flex items-center justify-center flex-shrink-0">
                  <Briefcase className="w-5 h-5 text-primary-400" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">{confirmDialog.title}</h3>
              </div>

              <div className="text-slate-300 text-sm sm:text-base leading-relaxed font-medium">
                {confirmDialog.message}
              </div>

              <div className="flex flex-col-reverse sm:flex-row gap-3 pt-2">
                <button
                  onClick={() => setConfirmDialog(null)}
                  className="w-full py-4 bg-white/5 hover:bg-white/10 border border-white/5 rounded-2xl text-[11px] font-black uppercase tracking-widest text-slate-400 transition-all touch-target"
                >
                  Hủy bỏ
                </button>
                <button
                  onClick={() => {
                    confirmDialog.onConfirm();
                    setConfirmDialog(null);
                  }}
                  className="w-full py-4 bg-primary-500 hover:bg-primary-400 text-white rounded-2xl text-[11px] font-black uppercase tracking-widest shadow-lg shadow-primary-500/20 transition-all touch-target"
                >
                  Xác nhận
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ConfirmDialog;
