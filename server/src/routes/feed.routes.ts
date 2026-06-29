import { Router } from 'express';
import { authMiddleware, AuthRequest } from '../middleware/auth';
import { FeedService } from '../services/feed.service';

const router = Router();

router.get('/', authMiddleware, async (req: AuthRequest, res, next) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const category = req.query.category as string;
    const lang = req.query.lang as string;

    const feed = await FeedService.getFeed(req.user!.id, page, limit, category, lang);
    res.json(feed);
  } catch (error) {
    next(error);
  }
});

router.get('/explore', async (req, res, next) => {
  try {
    const category = req.query.category as string;
    const search = req.query.search as string;
    const lang = req.query.lang as string;

    const items = await FeedService.getExplore(category, search, lang);
    res.json(items);
  } catch (error) {
    next(error);
  }
});

export default router;
