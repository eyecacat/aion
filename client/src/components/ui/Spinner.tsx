import React from 'react';
import { classNames } from '../../lib/utils';

interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  color?: 'violet' | 'white';
  className?: string;
}

export const Spinner: React.FC<SpinnerProps> = ({
  size = 'md',
  color = 'violet',
  className,
}) => {
  const sizes = {
    sm: 'w-4 h-4 border-2',
    md: 'w-8 h-8 border-3',
    lg: 'w-12 h-12 border-4',
  };

  const colors = {
    violet: 'border-aion-violet border-t-transparent',
    white: 'border-white border-t-transparent',
  };

  return (
    <div
      className={classNames(
        'rounded-full animate-spin',
        sizes[size],
        colors[color],
        className
      )}
    />
  );
};
