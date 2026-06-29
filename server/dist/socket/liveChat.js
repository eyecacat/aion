import jwt from 'jsonwebtoken';
export const setupLiveChat = (io) => {
    io.use((socket, next) => {
        const token = socket.handshake.auth.token;
        if (!token) {
            return next(new Error('Authentication error'));
        }
        jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
            if (err)
                return next(new Error('Authentication error'));
            socket.user = decoded;
            next();
        });
    });
    io.on('connection', (socket) => {
        console.log(`User connected: ${socket.user.id}`);
        socket.on('join_room', (contentId) => {
            socket.join(contentId);
            console.log(`User ${socket.user.id} joined room ${contentId}`);
        });
        socket.on('leave_room', (contentId) => {
            socket.leave(contentId);
        });
        socket.on('message', (data) => {
            io.to(data.contentId).emit('message', {
                userId: socket.user.id,
                username: data.username,
                contentId: data.contentId,
                message: data.message,
                timestamp: new Date().toISOString()
            });
        });
        socket.on('disconnect', () => {
            console.log(`User disconnected: ${socket.user.id}`);
        });
    });
};
