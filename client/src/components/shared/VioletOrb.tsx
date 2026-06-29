import React from 'react';
import { motion } from 'framer-motion';
import { classNames } from '../../lib/utils';

interface VioletOrbProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  pulse?: boolean;
  interactive?: boolean;
  className?: string;
}

export const VioletOrb: React.FC<VioletOrbProps> = ({
  size = 'md',
  pulse = true,
  interactive = false,
  className,
}) => {
  const sizes = {
    sm: 'w-24 h-24 blur-xl opacity-60',
    md: 'w-48 h-48 blur-2xl opacity-50',
    lg: 'w-72 h-72 blur-3xl opacity-40',
    xl: 'w-96 h-96 blur-[100px] opacity-30',
  };

  const orbVariants = {
    animate: {
      scale: pulse ? [1, 1.05, 0.95, 1] : 1,
      opacity: pulse ? [0.4, 0.5, 0.35, 0.4] : 0.4,
      rotate: [0, 90, 180, 360],
      transition: {
        duration: 8,
        repeat: Infinity,
        ease: 'easeInOut',
      },
    },
  };

  return (
    <div className="relative flex items-center justify-center">
      {/* Outer Glow */}
      <motion.div
        variants={orbVariants}
        animate="animate"
        className={classNames(
          'absolute bg-gradient-to-tr from-aion-violet via-aion-purple to-emerald-500 rounded-full',
          sizes[size],
          className
        )}
      />
      {/* Inner bright Core */}
      <div
        className={classNames(
          'absolute bg-white/20 rounded-full mix-blend-screen filter backdrop-blur-3xl border border-white/10 shadow-[inset_0_0_20px_rgba(255,255,255,0.2)]',
          size === 'sm' && 'w-10 h-10',
          size === 'md' && 'w-20 h-20',
          size === 'lg' && 'w-32 h-32',
          size === 'xl' && 'w-48 h-48'
        )}
      />
    </div>
  );
};
export default VioletOrb;
