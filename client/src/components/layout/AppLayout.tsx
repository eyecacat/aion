import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Sidebar } from './Sidebar';
import { BottomNav } from './BottomNav';
import { ToastContainer } from '../ui/ToastContainer';
import { useSocket } from '../../hooks/useSocket';

export const AppLayout: React.FC = () => {
  const location = useLocation();
  
  // Initialize socket connection at app level if authenticated
  useSocket();

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const isFeed = location.pathname === '/';

  return (
    <div className="min-h-screen bg-aion-void text-white selection:bg-aion-violet/30 flex flex-col md:flex-row">
      <Navbar />
      <Sidebar />
      
      <main className={`flex-1 w-full ${!isFeed ? 'pt-16 pb-16 md:pb-0 md:pl-64' : ''}`}>
        <Outlet />
      </main>

      <BottomNav />
      <ToastContainer />
    </div>
  );
};
