import { useUIStore } from '../stores/uiStore';

export const useToast = () => {
  const { addToast, removeToast } = useUIStore();

  return {
    addToast,
    removeToast,
    toast: (title: string, message?: string, type: 'info' | 'success' | 'warning' | 'error' | 'achievement' = 'info', duration = 3000) => {
      const id = Math.random().toString(36).substring(2, 9);
      addToast({ title, message, type, duration });
    }
  };
};
