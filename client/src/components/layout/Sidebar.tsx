import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { classNames } from '../../lib/utils';
import { useAuth } from '../../hooks/useAuth';
import { useUIStore } from '../../stores/uiStore';
import { motion, AnimatePresence } from 'framer-motion';

export const Sidebar: React.FC = () => {
  const { user } = useAuth();
  const { sidebarOpen, toggleSidebar } = useUIStore();
  const location = useLocation();

  const links = [
    { to: '/', icon: 'home', label: 'LIVE' },
    { to: '/explore', icon: 'compass', label: 'Explore' },
    { to: '/universe', icon: 'globe', label: 'Universe' },
    { to: '/create', icon: 'plus-circle', label: 'Create', requireAuth: true },
    { to: '/connections', icon: 'users', label: 'Connections', requireAuth: true },
    { to: `/profile/${user?.id}`, icon: 'user', label: 'Profile', requireAuth: true },
  ];

  const Icon = ({ name }: { name: string }) => {
    switch(name) {
      case 'home': return <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />;
      case 'compass': return <><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></>;
      case 'globe': return <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />;
      case 'plus-circle': return <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />;
      case 'users': return <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />;
      case 'user': return <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />;
      default: return null;
    }
  };

  const navContent = (
    <nav className="p-4 space-y-2">
      {links.map((link) => {
        if (link.requireAuth && !user) return null;
        const isActive = location.pathname === link.to;
        return (
          <Link
            key={link.to}
            to={link.to}
            onClick={() => window.innerWidth < 768 && toggleSidebar()}
            className={classNames(
              'flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 group',
              isActive ? 'bg-white/10 text-white' : 'text-white/60 hover:text-white hover:bg-white/5'
            )}
          >
            <svg className={classNames("w-6 h-6 transition-colors", isActive ? "text-aion-violet" : "group-hover:text-aion-violet")} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <Icon name={link.icon} />
            </svg>
            <span className="font-medium text-lg">{link.label}</span>
          </Link>
        );
      })}
    </nav>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 h-screen fixed left-0 top-0 pt-16 bg-aion-void border-r border-white/5 z-30">
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          {navContent}
        </div>
      </aside>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={toggleSidebar}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 left-0 w-72 bg-aion-card z-50 md:hidden flex flex-col border-r border-white/10 shadow-2xl"
            >
              <div className="h-16 flex items-center px-6 border-b border-white/10">
                <span className="text-xl font-bold tracking-tight text-white">AION</span>
              </div>
              <div className="flex-1 overflow-y-auto">
                {navContent}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
