import { Router } from 'express';
import { z } from 'zod';
import { validate } from '../middleware/validate';
import { authMiddleware } from '../middleware/auth';
import { AuthService } from '../services/auth.service';
const router = Router();
const registerSchema = z.object({
    body: z.object({
        username: z.string().min(3).max(30).regex(/^[a-zA-Z0-9_]+$/),
        email: z.string().email(),
        password: z.string().min(8).regex(/[A-Z]/).regex(/[0-9]/),
        displayName: z.string().optional(),
    }),
});
const loginSchema = z.object({
    body: z.object({
        email: z.string().email(),
        password: z.string(),
    }),
});
const onboardingSchema = z.object({
    body: z.object({
        stylePreferences: z.array(z.string()),
        aiTwinName: z.string().min(2),
        language: z.string().min(2).max(5),
    }),
});
router.post('/register', validate(registerSchema), async (req, res, next) => {
    try {
        const data = await AuthService.register(req.body);
        res.status(201).json(data);
    }
    catch (error) {
        next(error);
    }
});
router.post('/login', validate(loginSchema), async (req, res, next) => {
    try {
        const data = await AuthService.login(req.body);
        res.json(data);
    }
    catch (error) {
        next(error);
    }
});
router.post('/logout', authMiddleware, async (req, res, next) => {
    try {
        const { refreshToken } = req.body;
        if (refreshToken && req.user) {
            await AuthService.logout(req.user.id, refreshToken);
        }
        res.json({ success: true });
    }
    catch (error) {
        next(error);
    }
});
router.post('/refresh', async (req, res, next) => {
    try {
        const { refreshToken } = req.body;
        if (!refreshToken)
            return res.status(400).json({ error: { message: 'Token required', code: 'BAD_REQUEST' } });
        const data = await AuthService.refreshAccessToken(refreshToken);
        res.json(data);
    }
    catch (error) {
        next(error);
    }
});
router.get('/me', authMiddleware, async (req, res, next) => {
    try {
        const user = await AuthService.getMe(req.user.id);
        res.json(user);
    }
    catch (error) {
        next(error);
    }
});
router.put('/onboarding', authMiddleware, validate(onboardingSchema), async (req, res, next) => {
    try {
        const user = await AuthService.updateOnboarding(req.user.id, req.body);
        res.json(user);
    }
    catch (error) {
        next(error);
    }
});
export default router;
