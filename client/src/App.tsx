import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';
import { useAuth } from './hooks/useAuth';
import { useAuthStore } from './stores/authStore';
import api from './lib/api';

// Lazy load pages for performance
const Welcome = React.lazy(() => import('./features/welcome/Welcome'));
const Login = React.lazy(() => import('./features/auth/Login'));
const Register = React.lazy(() => import('./features/auth/Register'));
const Onboarding = React.lazy(() => import('./features/onboarding/Onboarding'));
const Feed = React.lazy(() => import('./features/feed/Feed'));
const Explore = React.lazy(() => import('./features/explore/Explore'));
const Universe = React.lazy(() => import('./features/universe/Universe'));
const Create = React.lazy(() => import('./features/create/Create'));
const Profile = React.lazy(() => import('./features/profile/Profile'));
const Connections = React.lazy(() => import('./features/connections/Connections'));
const Admin = React.lazy(() => import('./features/admin/Admin'));

const Settings = React.lazy(() => import('./features/settings/SettingsPage'));

const TwinChat = React.lazy(() => import('./features/feed/TwinChat'));

const ProtectedRoute = ({ children, requireAdmin = false }: { children: React.ReactNode, requireAdmin?: boolean }) => {
  const { user, isAuthenticated, isLoading } = useAuth();
  
  if (isLoading) return <div className="h-screen flex items-center justify-center"><div className="w-8 h-8 border-4 border-aion-violet border-t-transparent rounded-full animate-spin"></div></div>;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (requireAdmin && user?.role !== 'admin') return <Navigate to="/" replace />;
  
  return <>{children}</>;
};

function App() {
  const { setAuth, setUser, clearAuth, setLoading } = useAuth();

  // Initial auth check
  useEffect(() => {
    const initAuth = async () => {
      try {
        const token = useAuthStore.getState().accessToken || (localStorage.getItem('aion_auth') ? JSON.parse(localStorage.getItem('aion_auth')!).state.accessToken : null);
        if (token) {
          const { data } = await api.get('/auth/me');
          setUser(data);
        } else {
          setLoading(false);
        }
      } catch (err) {
        clearAuth();
      } finally {
        setLoading(false);
      }
    };
    initAuth();
  }, [setUser, clearAuth, setLoading]);

  return (
    <Router>
      <React.Suspense fallback={<div className="h-screen w-screen flex items-center justify-center bg-aion-void"><div className="w-12 h-12 border-4 border-aion-violet border-t-transparent rounded-full animate-spin" /></div>}>
        <Routes>
          <Route path="/welcome" element={<Welcome />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/onboarding" element={<ProtectedRoute><Onboarding /></ProtectedRoute>} />
          
          <Route element={<AppLayout />}>
            <Route path="/" element={<Feed />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/universe" element={<ProtectedRoute><Universe /></ProtectedRoute>} />
            <Route path="/universe/twin" element={<ProtectedRoute><TwinChat /></ProtectedRoute>} />
            
            <Route path="/create" element={<ProtectedRoute><Create /></ProtectedRoute>} />
            <Route path="/profile/:id" element={<Profile />} />
            <Route path="/connections" element={<ProtectedRoute><Connections /></ProtectedRoute>} />
            <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
            
            <Route path="/admin/*" element={<ProtectedRoute requireAdmin><Admin /></ProtectedRoute>} />
          </Route>
        </Routes>
      </React.Suspense>
    </Router>
  );
}

export default App;
