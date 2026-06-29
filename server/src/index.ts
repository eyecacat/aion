import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { createServer } from 'http';
import { Server as SocketServer } from 'socket.io';
import path from 'path';

import authRouter from './routes/auth.routes';
import contentRouter from './routes/content.routes';
import feedRouter from './routes/feed.routes';
import aiRouter from './routes/ai.routes';
import userRouter from './routes/user.routes';
import uploadRouter from './routes/upload.routes';
import adminRouter from './routes/admin.routes';
import notificationRouter from './routes/notification.routes';
import { errorHandler } from './middleware/errorHandler';
import { setupLiveChat } from './socket/liveChat';
import { createRateLimiter } from './middleware/rateLimit';

const app = express();
const httpServer = createServer(app);
export const io = new SocketServer(httpServer, {
  cors: { origin: process.env.CLIENT_URL || 'http://localhost:5173', methods: ['GET', 'POST'], credentials: true }
});

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173', credentials: true }));
app.use(express.json({ limit: '100mb' }));
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));

// Simple global rate limiter
app.use(createRateLimiter({ windowMs: 15 * 60 * 1000, maxRequests: 500 }));

app.use('/api/v1/auth',          authRouter);
app.use('/api/v1/content',       contentRouter);
app.use('/api/v1/feed',          feedRouter);
app.use('/api/v1/ai',            aiRouter);
app.use('/api/v1/users',         userRouter);
app.use('/api/v1/upload',        uploadRouter);
app.use('/api/v1/admin',         adminRouter);
app.use('/api/v1/notifications', notificationRouter);

app.use(errorHandler);

setupLiveChat(io);

const PORT = Number(process.env.PORT) || 3001;
httpServer.listen(PORT, () => console.log(`✨ AION Server → http://localhost:${PORT}`));
