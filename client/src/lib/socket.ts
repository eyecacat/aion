import { io, Socket } from 'socket.io-client';
import { useAuthStore } from '../stores/authStore';

let socket: Socket | null = null;

export const getSocket = (): Socket => {
  if (!socket) {
    socket = io((import.meta as any).env.VITE_SERVER_URL || 'http://localhost:3001', {
      autoConnect: false,
      auth: (cb) => {
        const token = useAuthStore.getState().accessToken;
        cb({ token });
      }
    });
  }
  return socket;
};

export const connectSocket = () => {
  const s = getSocket();
  if (!s.connected) {
    s.connect();
  }
  return s;
};

export const disconnectSocket = () => {
  if (socket?.connected) {
    socket.disconnect();
  }
};
