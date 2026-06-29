import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useUIStore } from '../../stores/uiStore';
import { Avatar } from '../ui/Avatar';
import { motion } from 'framer-motion';

export const Navbar: React.FC = () => {
  const { user } = useAuth();
  const { toggleSidebar } = useUIStore();
  const location = useLocation();

  // Hide on feed page for mobile to save space
  if (location.pathname === '/' && window.innerWidth < 768) return null;

  return (
    <header className="fixed top-0 inset-x-0 h-16 z-40 bg-aion-void/80 backdrop-blur-md border-b border-white/5">
      <div className="flex items-center justify-between h-full px-4 sm:px-6">
        <div className="flex items-center gap-4">
          <button 
            onClick={toggleSidebar}
            className="p-2 -ml-2 text-white/70 hover:text-white md:hidden"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-aion-violet to-aion-purple flex items-center justify-center shadow-[0_0_15px_rgba(155,127,247,0.5)] group-hover:shadow-[0_0_20px_rgba(155,127,247,0.8)] transition-all">
              <span className="text-white font-bold text-sm tracking-tighter">A</span>
            </div>
            <span className="text-xl font-bold tracking-tight text-white hidden sm:block">AION</span>
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <Link to="/explore" className="text-white/70 hover:text-white transition-colors hidden sm:block">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </Link>
          
          <Link to="/notifications" className="text-white/70 hover:text-white transition-colors relative">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            <span className="absolute top-0 right-0 w-2 h-2 bg-aion-violet rounded-full"></span>
          </Link>

          {user ? (
            <Link to={`/profile/${user.id}`}>
              <Avatar src={user.avatarUrl || undefined} name={user.displayName || undefined} size="sm" />
            </Link>
          ) : (
            <Link to="/login" className="text-sm font-medium text-white hover:text-aion-violet transition-colors">
              Sign In
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};
