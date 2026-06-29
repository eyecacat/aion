import React from 'react';
import { motion } from 'framer-motion';
import { Award, Zap } from 'lucide-react';
import { Achievement } from '../../types';

interface AchievementToastProps {
  achievement: Achievement;
  onClose?: () => void;
}

export const AchievementToast: React.FC<AchievementToastProps> = ({
  achievement,
  onClose,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 50 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: -20 }}
      className="max-w-md w-full bg-gradient-to-r from-amber-950/80 to-yellow-950/80 border border-amber-500/50 rounded-2xl p-4 shadow-[0_0_30px_rgba(245,158,11,0.2)] backdrop-blur-2xl flex gap-4 pointer-events-auto"
    >
      <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
        <Award className="w-6 h-6 animate-bounce" />
      </div>
      <div className="flex-1 min-w-0">
        <span className="text-[10px] uppercase tracking-widest text-amber-400 font-bold flex items-center gap-1">
          <Zap className="w-3 h-3 fill-amber-400" />
          Achievement Unlocked
        </span>
        <h4 className="text-white font-bold text-base mt-0.5 truncate">
          {achievement.nameEn}
        </h4>
        <p className="text-amber-200/70 text-xs mt-1">
          {achievement.descriptionEn}
        </p>
      </div>
    </motion.div>
  );
};
export default AchievementToast;
