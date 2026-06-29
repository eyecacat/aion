import { create } from 'zustand';
import { ChatMessage } from '../types';

interface TwinState {
  messages: ChatMessage[];
  sessionId: string | null;
  isTyping: boolean;
  addMessage: (message: ChatMessage) => void;
  setTyping: (isTyping: boolean) => void;
  clearMessages: () => void;
  setSessionId: (id: string | null) => void;
}

export const useTwinStore = create<TwinState>((set) => ({
  messages: [],
  sessionId: null,
  isTyping: false,
  addMessage: (message) => set((state) => ({ messages: [...state.messages, message] })),
  setTyping: (isTyping) => set({ isTyping }),
  clearMessages: () => set({ messages: [] }),
  setSessionId: (sessionId) => set({ sessionId }),
}));
