import { Router } from 'express';
import { authMiddleware, AuthRequest } from '../middleware/auth';
import { NotificationService } from '../services/notification.service';

const router = Router();

router.use(authMiddleware);

router.get('/', async (req: AuthRequest, res, next) => {
  try {
    const notifications = await NotificationService.getForUser(req.user!.id);
    res.json(notifications);
  } catch (error) {
    next(error);
  }
});

router.put('/:id/read', async (req: AuthRequest, res, next) => {
  try {
    const result = await NotificationService.markRead(req.user!.id, req.params.id as string);
    res.json(result);
  } catch (error) {
    next(error);
  }
});

router.put('/read-all', async (req: AuthRequest, res, next) => {
  try {
    const result = await NotificationService.markAllRead(req.user!.id);
    res.json(result);
  } catch (error) {
    next(error);
  }
});

export default router;
