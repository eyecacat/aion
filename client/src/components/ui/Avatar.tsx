import React from 'react';
import { classNames, getInitials } from '../../lib/utils';

interface AvatarProps {
  src?: string | null;
  alt?: string;
  name?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  ring?: boolean;
  className?: string;
}

export const Avatar: React.FC<AvatarProps> = ({ src, alt, name, size = 'md', ring = false, className }) => {
  const sizes = {
    sm: 'h-8 w-8 text-xs',
    md: 'h-10 w-10 text-sm',
    lg: 'h-12 w-12 text-base',
    xl: 'h-16 w-16 text-lg',
  };

  return (
    <div
      className={classNames(
        'relative inline-flex items-center justify-center overflow-hidden rounded-full bg-aion-border/50 shrink-0',
        ring ? 'ring-2 ring-aion-violet ring-offset-2 ring-offset-aion-void' : '',
        sizes[size],
        className
      )}
    >
      {src ? (
        <img
          src={src}
          alt={alt || name || 'Avatar'}
          className="h-full w-full object-cover"
        />
      ) : (
        <span className="font-medium text-white">
          {getInitials(name || 'AION')}
        </span>
      )}
    </div>
  );
};
