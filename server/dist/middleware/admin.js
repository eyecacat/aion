export const adminMiddleware = (req, res, next) => {
    if (!req.user) {
        return res.status(401).json({ error: { message: 'Unauthorized', code: 'UNAUTHORIZED' } });
    }
    if (req.user.role !== 'admin' && req.user.role !== 'moderator') {
        return res.status(403).json({ error: { message: 'Forbidden: Admin access required', code: 'FORBIDDEN' } });
    }
    next();
};
