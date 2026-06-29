import { useEffect } from 'react';
import { getSocket, connectSocket, disconnectSocket } from '../lib/socket';
import { useAuthStore } from '../stores/authStore';

export const useSocket = (contentId?: string, onMessage?: (data: any) => void) => {
  const isAuthenticated = useAuthStore(state => state.isAuthenticated);

  useEffect(() => {
    if (!isAuthenticated) return;

    const socket = connectSocket();

    if (contentId) {
      socket.emit('join_room', contentId);
    }

    if (onMessage) {
      socket.on('message', onMessage);
    }

    return () => {
      if (contentId) {
        socket.emit('leave_room', contentId);
      }
      if (onMessage) {
        socket.off('message', onMessage);
      }
      // disconnectSocket(); // Keep connection alive across pages for better UX
    };
  }, [contentId, isAuthenticated, onMessage]);

  return {
    sendMessage: (contentId: string, message: string, username: string) => {
      const socket = getSocket();
      if (socket.connected) {
        socket.emit('message', { contentId, message, username });
      }
    }
  };
};
