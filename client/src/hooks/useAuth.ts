import { useAuthStore } from '../stores/authStore';

export const useAuth = () => {
  const { user, isAuthenticated, isLoading, setAuth, setUser, clearAuth, setLoading } = useAuthStore();
  
  return {
    user,
    isAuthenticated,
    isLoading,
    setAuth,
    setUser,
    clearAuth,
    setLoading,
    login: (token: string, refresh: string, userData: any) => {
      setAuth(token, refresh);
      setUser(userData);
    },
    logout: () => clearAuth(),
  };
};
