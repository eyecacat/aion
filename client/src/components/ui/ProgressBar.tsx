import React from 'react';
import { motion } from 'framer-motion';
import { classNames } from '../../lib/utils';

interface ProgressBarProps {
  value: number; // 0 to 100
  color?: 'violet' | 'aurora' | 'amber';
  size?: 'sm' | 'md';
  showLabel?: boolean;
  className?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  color = 'violet',
  size = 'sm',
  showLabel = false,
  className,
}) => {
  const roundedValue = Math.min(Math.max(0, Math.round(value)), 100);

  const colors = {
    violet: 'bg-gradient-to-r from-aion-violet to-aion-purple shadow-[0_0_8px_rgba(155,127,247,0.5)]',
    aurora: 'bg-gradient-to-r from-emerald-400 to-teal-500 shadow-[0_0_8px_rgba(52,211,153,0.5)]',
    amber: 'bg-gradient-to-r from-amber-400 to-orange-500 shadow-[0_0_8px_rgba(251,191,36,0.5)]',
  };

  const heights = {
    sm: 'h-1.5',
    md: 'h-3',
  };

  return (
    <div className={classNames('w-full flex flex-col gap-1.5', className)}>
      {showLabel && (
        <div className="flex justify-between text-xs text-white/60 font-mono">
          <span>Progress</span>
          <span>{roundedValue}%</span>
        </div>
      )}
      <div className={classNames('w-full bg-white/5 rounded-full overflow-hidden border border-white/5', heights[size])}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${roundedValue}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className={classNames('h-full rounded-full', colors[color])}
        />
      </div>
    </div>
  );
};
