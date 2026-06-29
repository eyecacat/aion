export const createRateLimiter = (config) => {
    const store = new Map();
    return (req, res, next) => {
        const ip = req.ip || req.socket.remoteAddress || 'unknown';
        const now = Date.now();
        let record = store.get(ip);
        if (!record || record.resetTime < now) {
            record = { count: 1, resetTime: now + config.windowMs };
            store.set(ip, record);
        }
        else {
            record.count++;
        }
        res.setHeader('X-RateLimit-Limit', config.maxRequests);
        res.setHeader('X-RateLimit-Remaining', Math.max(0, config.maxRequests - record.count));
        res.setHeader('X-RateLimit-Reset', Math.ceil(record.resetTime / 1000));
        if (record.count > config.maxRequests) {
            return res.status(429).json({
                error: {
                    message: 'Too many requests, please try again later.',
                    code: 'RATE_LIMIT_EXCEEDED'
                }
            });
        }
        next();
    };
};
