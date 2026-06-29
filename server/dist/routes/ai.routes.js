import { Router } from 'express';
import { z } from 'zod';
import { validate } from '../middleware/validate';
import { authMiddleware } from '../middleware/auth';
import { AIService } from '../services/ai.service';
import { PerspectiveService } from '../services/perspective.service';
import { db } from '../db';
import { eq } from 'drizzle-orm';
import { content } from '../db/schema';
const router = Router();
const chatSchema = z.object({
    body: z.object({
        contentId: z.string(),
        message: z.string().min(1).max(500),
        aiContext: z.string().optional(),
    }),
});
const twinSchema = z.object({
    body: z.object({
        twinName: z.string(),
        message: z.string().min(1).max(500),
    }),
});
router.post('/chat', authMiddleware, validate(chatSchema), async (req, res, next) => {
    try {
        const { contentId, message, aiContext } = req.body;
        const item = await db.query.content.findFirst({ where: eq(content.id, contentId) });
        const response = await AIService.chatWithContent(req.user.id, contentId, message, aiContext || item?.aiContext || 'general');
        if (item?.perspectiveVector) {
            await PerspectiveService.updateScore(req.user.id, item.perspectiveVector);
        }
        res.json(response);
    }
    catch (error) {
        next(error);
    }
});
router.post('/twin', authMiddleware, validate(twinSchema), async (req, res, next) => {
    try {
        const { twinName, message } = req.body;
        const response = await AIService.chatWithTwin(req.user.id, twinName, message);
        res.json(response);
    }
    catch (error) {
        next(error);
    }
});
export default router;
