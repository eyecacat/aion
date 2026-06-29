import { Router } from 'express';
import { authMiddleware } from '../middleware/auth';
import { FeedService } from '../services/feed.service';
const router = Router();
router.get('/', authMiddleware, async (req, res, next) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const category = req.query.category;
        const lang = req.query.lang;
        const feed = await FeedService.getFeed(req.user.id, page, limit, category, lang);
        res.json(feed);
    }
    catch (error) {
        next(error);
    }
});
router.get('/explore', async (req, res, next) => {
    try {
        const category = req.query.category;
        const search = req.query.search;
        const lang = req.query.lang;
        const items = await FeedService.getExplore(category, search, lang);
        res.json(items);
    }
    catch (error) {
        next(error);
    }
});
export default router;
