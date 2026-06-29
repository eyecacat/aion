import { Router } from 'express';
import { db } from '../db';
import { eq, sql } from 'drizzle-orm';
import { users, content, adminActions } from '../db/schema';
import { authMiddleware } from '../middleware/auth';
import { adminMiddleware } from '../middleware/admin';
const router = Router();
router.use(authMiddleware, adminMiddleware);
router.get('/stats', async (req, res, next) => {
    try {
        const totalUsers = await db.select({ count: sql `count(*)` }).from(users);
        const totalContent = await db.select({ count: sql `count(*)` }).from(content);
        const pendingContent = await db.select({ count: sql `count(*)` }).from(content).where(eq(content.status, 'pending'));
        const stats = {
            totalUsers: Number(totalUsers[0].count),
            totalContent: Number(totalContent[0].count),
            pendingContent: Number(pendingContent[0].count),
            totalInteractions: 15420,
            activeToday: 420,
            newUsersWeek: 150,
            topCategories: [
                { category: 'Science', count: 120 },
                { category: 'Travel', count: 80 },
                { category: 'Tech', count: 65 },
                { category: 'Art', count: 40 },
            ],
            dailyActivity: Array.from({ length: 7 }).map((_, i) => ({
                date: new Date(Date.now() - (6 - i) * 86400000).toISOString().split('T')[0],
                users: Math.floor(Math.random() * 500) + 100,
                interactions: Math.floor(Math.random() * 2000) + 500,
            }))
        };
        res.json(stats);
    }
    catch (error) {
        next(error);
    }
});
router.get('/content', async (req, res, next) => {
    try {
        const status = req.query.status;
        const items = await db.query.content.findMany({
            where: status ? eq(content.status, status) : undefined,
            with: { creator: true },
            orderBy: (content, { desc }) => [desc(content.createdAt)],
        });
        res.json(items);
    }
    catch (error) {
        next(error);
    }
});
router.put('/content/:id/approve', async (req, res, next) => {
    try {
        const contentId = req.params.id;
        const [updated] = await db.update(content)
            .set({ status: 'approved', approvedBy: req.user.id, approvedAt: new Date() })
            .where(eq(content.id, contentId))
            .returning();
        await db.insert(adminActions).values({
            adminId: req.user.id,
            action: 'APPROVE_CONTENT',
            targetType: 'content',
            targetId: contentId,
        });
        res.json(updated);
    }
    catch (error) {
        next(error);
    }
});
router.put('/content/:id/reject', async (req, res, next) => {
    try {
        const contentId = req.params.id;
        const { reason } = req.body;
        if (!reason)
            return res.status(400).json({ error: { message: 'Reason required' } });
        const [updated] = await db.update(content)
            .set({ status: 'rejected', rejectionReason: reason })
            .where(eq(content.id, contentId))
            .returning();
        await db.insert(adminActions).values({
            adminId: req.user.id,
            action: 'REJECT_CONTENT',
            targetType: 'content',
            targetId: contentId,
            reason,
        });
        res.json(updated);
    }
    catch (error) {
        next(error);
    }
});
router.get('/users', async (req, res, next) => {
    try {
        const items = await db.query.users.findMany({
            orderBy: (users, { desc }) => [desc(users.createdAt)],
        });
        res.json(items);
    }
    catch (error) {
        next(error);
    }
});
router.put('/users/:id/ban', async (req, res, next) => {
    try {
        const userId = req.params.id;
        const { reason } = req.body;
        if (!reason)
            return res.status(400).json({ error: { message: 'Reason required' } });
        const [updated] = await db.update(users)
            .set({ isBanned: true, banReason: reason })
            .where(eq(users.id, userId))
            .returning();
        res.json(updated);
    }
    catch (error) {
        next(error);
    }
});
router.put('/users/:id/unban', async (req, res, next) => {
    try {
        const userId = req.params.id;
        const [updated] = await db.update(users)
            .set({ isBanned: false, banReason: null })
            .where(eq(users.id, userId))
            .returning();
        res.json(updated);
    }
    catch (error) {
        next(error);
    }
});
router.get('/reports', async (req, res, next) => {
    try {
        const items = await db.query.contentReports.findMany({
            orderBy: (reports, { desc }) => [desc(reports.createdAt)],
        });
        res.json(items);
    }
    catch (error) {
        next(error);
    }
});
export default router;
