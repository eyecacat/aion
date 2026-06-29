import React from 'react';
import { motion } from 'framer-motion';
import { classNames } from '../../lib/utils';

interface AionLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  animated?: boolean;
  className?: string;
}

export const AionLogo: React.FC<AionLogoProps> = ({
  size = 'md',
  animated = true,
  className,
}) => {
  const sizes = {
    sm: 'text-lg tracking-wider',
    md: 'text-2xl tracking-widest',
    lg: 'text-4xl tracking-widest',
    xl: 'text-6xl tracking-widest',
  };

  const textClass = classNames(
    'font-display font-black bg-gradient-to-r from-aion-violet via-aion-purple to-emerald-400 bg-clip-text text-transparent filter drop-shadow-[0_0_12px_rgba(155,127,247,0.3)]',
    sizes[size],
    className
  );

  if (!animated) {
    return <span className={textClass}>AION</span>;
  }

  return (
    <motion.span
      className={textClass}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      AION
    </motion.span>
  );
};
export default AionLogo;
