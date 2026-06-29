import { Router } from 'express';
import { db } from '../db';
import { eq } from 'drizzle-orm';
import { users } from '../db/schema';
import { authMiddleware } from '../middleware/auth';
import { ContentService } from '../services/content.service';
import { AchievementService } from '../services/achievement.service';
const router = Router();
router.get('/:id', async (req, res, next) => {
    try {
        const user = await db.query.users.findFirst({
            where: eq(users.id, req.params.id),
            columns: {
                id: true,
                username: true,
                displayName: true,
                avatarUrl: true,
                bio: true,
                role: true,
                aiTwinName: true,
                perspectiveScore: true,
                createdAt: true,
            }
        });
        if (!user) {
            return res.status(404).json({ error: { message: 'User not found' } });
        }
        res.json(user);
    }
    catch (error) {
        next(error);
    }
});
router.get('/:id/content', async (req, res, next) => {
    try {
        const items = await ContentService.getByCreator(req.params.id);
        res.json(items);
    }
    catch (error) {
        next(error);
    }
});
router.put('/profile', authMiddleware, async (req, res, next) => {
    try {
        const { displayName, bio, avatarUrl } = req.body;
        const [updated] = await db.update(users)
            .set({ displayName, bio, avatarUrl })
            .where(eq(users.id, req.user.id))
            .returning();
        const { passwordHash: _, ...publicUser } = updated;
        res.json(publicUser);
    }
    catch (error) {
        next(error);
    }
});
router.get('/me/achievements', authMiddleware, async (req, res, next) => {
    try {
        // Check and award first
        await AchievementService.checkAndAward(req.user.id);
        // Get all
        const achievements = await AchievementService.getUserAchievements(req.user.id);
        res.json(achievements);
    }
    catch (error) {
        next(error);
    }
});
router.get('/me/connections', authMiddleware, async (req, res, next) => {
    try {
        const conns = await db.query.connections.findMany({
            where: (connections, { eq, or }) => or(eq(connections.userAId, req.user.id), eq(connections.userBId, req.user.id)),
        });
        res.json(conns);
    }
    catch (error) {
        next(error);
    }
});
export default router;
