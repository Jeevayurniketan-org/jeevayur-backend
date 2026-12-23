export function createRateLimiter(options) {
    const hits = new Map();
    return (req, res, next) => {
        const key = req.ip || req.socket.remoteAddress || 'unknown';
        const now = Date.now();
        const record = hits.get(key);
        if (!record || now > record.resetAt) {
            hits.set(key, { count: 1, resetAt: now + options.windowMs });
            next();
            return;
        }
        record.count += 1;
        if (record.count > options.max) {
            res.status(429).json({
                success: false,
                message: options.message || 'Too many requests, please try again later.',
            });
            return;
        }
        next();
    };
}
