import { Server, Socket } from 'socket.io';
import jwt from 'jsonwebtoken';

export const setupLiveChat = (io: Server) => {
  io.use((socket, next) => {
    const token = socket.handshake.auth.token;
    if (!token) {
      return next(new Error('Authentication error'));
    }
    jwt.verify(token, process.env.JWT_SECRET as string, (err: any, decoded: any) => {
      if (err) return next(new Error('Authentication error'));
      (socket as any).user = decoded;
      next();
    });
  });

  io.on('connection', (socket: Socket) => {
    console.log(`User connected: ${(socket as any).user.id}`);

    socket.on('join_room', (contentId: string) => {
      socket.join(contentId);
      console.log(`User ${(socket as any).user.id} joined room ${contentId}`);
    });

    socket.on('leave_room', (contentId: string) => {
      socket.leave(contentId);
    });

    socket.on('message', (data: { contentId: string; message: string; username: string }) => {
      io.to(data.contentId).emit('message', {
        userId: (socket as any).user.id,
        username: data.username,
        contentId: data.contentId,
        message: data.message,
        timestamp: new Date().toISOString()
      });
    });

    socket.on('disconnect', () => {
      console.log(`User disconnected: ${(socket as any).user.id}`);
    });
  });
};
