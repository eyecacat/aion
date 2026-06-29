import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { classNames } from '../../lib/utils';
import { Avatar } from '../ui/Avatar';

export const BottomNav: React.FC = () => {
  const { user } = useAuth();
  const location = useLocation();

  // Hide on desktop
  // Also hide if we are in the feed (root) because feed takes over full screen on mobile
  if (window.innerWidth >= 768 || location.pathname === '/') return null;

  const links = [
    { to: '/', icon: 'home', label: 'LIVE' },
    { to: '/explore', icon: 'compass', label: 'Explore' },
    { to: '/create', icon: 'plus-circle', label: 'Create' },
    { to: `/profile/${user?.id}`, icon: 'user', label: 'Profile' },
  ];

  const Icon = ({ name }: { name: string }) => {
    switch(name) {
      case 'home': return <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />;
      case 'compass': return <><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></>;
      case 'plus-circle': return <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />;
      case 'user': return <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />;
      default: return null;
    }
  };

  return (
    <nav className="fixed bottom-0 inset-x-0 h-16 bg-aion-void/90 backdrop-blur-lg border-t border-white/10 z-40 md:hidden pb-safe">
      <div className="flex items-center justify-around h-full px-2">
        {links.map((link) => {
          if (!user && (link.label === 'Create' || link.label === 'Profile')) return null;
          const isActive = location.pathname === link.to;

          return (
            <Link
              key={link.to}
              to={link.to}
              className={classNames(
                'flex flex-col items-center justify-center w-full h-full space-y-1',
                isActive ? 'text-white' : 'text-white/50 hover:text-white/80'
              )}
            >
              {link.icon === 'user' && user ? (
                <div className={classNames("rounded-full p-0.5 transition-colors", isActive ? "bg-white" : "bg-transparent")}>
                  <Avatar src={user.avatarUrl || undefined} name={user.displayName || undefined} size="sm" className={isActive ? "border-2 border-aion-void" : ""} />
                </div>
              ) : (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <Icon name={link.icon} />
                </svg>
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
};
