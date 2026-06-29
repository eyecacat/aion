import { create } from 'zustand';
import { Toast } from '../types';

interface UIState {
  toasts: Toast[];
  sidebarOpen: boolean;
  isMobile: boolean;
  theme: 'dark' | 'light';
  addToast: (toast: Omit<Toast, 'id'>) => void;
  removeToast: (id: string) => void;
  toggleSidebar: () => void;
  setMobile: (isMobile: boolean) => void;
}

export const useUIStore = create<UIState>((set) => ({
  toasts: [],
  sidebarOpen: false,
  isMobile: false,
  theme: 'dark',
  addToast: (toast) => set((state) => {
    const id = Math.random().toString(36).substring(2, 9);
    return { toasts: [...state.toasts, { ...toast, id }] };
  }),
  removeToast: (id) => set((state) => ({
    toasts: state.toasts.filter(t => t.id !== id)
  })),
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  setMobile: (isMobile) => set({ isMobile }),
}));
