import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useUIStore } from '../../stores/uiStore';
import { classNames } from '../../lib/utils';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useUIStore();

  return (
    <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2 w-full max-w-sm pointer-events-none px-4 sm:px-0">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
            className={classNames(
              'pointer-events-auto flex items-start gap-3 p-4 rounded-xl shadow-lg border backdrop-blur-md',
              toast.type === 'success' ? 'bg-green-500/10 border-green-500/20 text-green-50' :
              toast.type === 'error' ? 'bg-red-500/10 border-red-500/20 text-red-50' :
              toast.type === 'warning' ? 'bg-yellow-500/10 border-yellow-500/20 text-yellow-50' :
              'bg-white/10 border-white/10 text-white'
            )}
          >
            <div className="flex-1">
              <h4 className="font-medium text-sm">{toast.title}</h4>
              {toast.message && <p className="text-sm opacity-80 mt-1">{toast.message}</p>}
            </div>
            <button
              onClick={() => removeToast(toast.id!)}
              className="text-white/50 hover:text-white shrink-0"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
