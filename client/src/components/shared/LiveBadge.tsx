import React from 'react';
import { classNames } from '../../lib/utils';

interface LiveBadgeProps {
  className?: string;
  small?: boolean;
}

export const LiveBadge: React.FC<LiveBadgeProps> = ({ className, small = false }) => {
  return (
    <span
      className={classNames(
        'inline-flex items-center gap-1.5 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 font-bold tracking-wider uppercase shadow-[0_0_10px_rgba(239,68,68,0.2)] select-none',
        small ? 'px-2 py-0.5 text-[10px]' : 'px-3 py-1 text-xs',
        className
      )}
    >
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
      </span>
      LIVE
    </span>
  );
};
export default LiveBadge;
