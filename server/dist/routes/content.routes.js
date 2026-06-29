import { Router } from 'express';
import { z } from 'zod';
import { validate } from '../middleware/validate';
import { authMiddleware } from '../middleware/auth';
import { ContentService } from '../services/content.service';
const router = Router();
const createContentSchema = z.object({
    body: z.object({
        title: z.string().min(3).max(200),
        description: z.string().optional(),
        videoUrl: z.string().url().optional(),
        thumbnailUrl: z.string().url().optional(),
        category: z.string(),
        aiContext: z.string().optional(),
        isLiveInteractive: z.boolean().default(true),
        language: z.string().optional(),
        tags: z.array(z.string()).optional(),
    }),
});
router.get('/:id', async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        let userId;
        if (authHeader?.startsWith('Bearer ')) {
            // Optional auth for get
            try {
                const jwt = require('jsonwebtoken');
                const decoded = jwt.verify(authHeader.split(' ')[1], process.env.JWT_SECRET);
                userId = decoded.id;
            }
            catch (e) { }
        }
        const content = await ContentService.getById(req.params.id, userId);
        res.json(content);
    }
    catch (error) {
        next(error);
    }
});
router.post('/', authMiddleware, validate(createContentSchema), async (req, res, next) => {
    try {
        const content = await ContentService.create(req.user.id, req.body);
        res.status(201).json(content);
    }
    catch (error) {
        next(error);
    }
});
router.put('/:id', authMiddleware, async (req, res, next) => {
    try {
        const content = await ContentService.update(req.params.id, req.user.id, req.body);
        res.json(content);
    }
    catch (error) {
        next(error);
    }
});
router.delete('/:id', authMiddleware, async (req, res, next) => {
    try {
        await ContentService.remove(req.params.id, req.user.id, req.user.role);
        res.json({ success: true });
    }
    catch (error) {
        next(error);
    }
});
router.post('/:id/like', authMiddleware, async (req, res, next) => {
    try {
        const result = await ContentService.toggleLike(req.user.id, req.params.id);
        res.json(result);
    }
    catch (error) {
        next(error);
    }
});
router.post('/:id/save', authMiddleware, async (req, res, next) => {
    try {
        const result = await ContentService.toggleSave(req.user.id, req.params.id);
        res.json(result);
    }
    catch (error) {
        next(error);
    }
});
router.post('/:id/view', async (req, res, next) => {
    try {
        // Optional auth
        let userId;
        const authHeader = req.headers.authorization;
        if (authHeader?.startsWith('Bearer ')) {
            try {
                const jwt = require('jsonwebtoken');
                const decoded = jwt.verify(authHeader.split(' ')[1], process.env.JWT_SECRET);
                userId = decoded.id;
            }
            catch (e) { }
        }
        const result = await ContentService.recordView(userId || 'anonymous', req.params.id);
        res.json(result);
    }
    catch (error) {
        next(error);
    }
});
router.post('/:id/report', authMiddleware, async (req, res, next) => {
    try {
        const { reason } = req.body;
        if (!reason)
            return res.status(400).json({ error: { message: 'Reason required' } });
        const result = await ContentService.report(req.user.id, req.params.id, reason);
        res.json(result);
    }
    catch (error) {
        next(error);
    }
});
export default router;
