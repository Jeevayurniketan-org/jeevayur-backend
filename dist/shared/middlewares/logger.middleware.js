import { Logger } from '../logging/Logger.js';
export class LoggerMiddleware {
    static handle = (req, res, next) => {
        const start = Date.now();
        res.on('finish', () => {
            const duration = Date.now() - start;
            Logger.http(req.method, req.originalUrl, res.statusCode, duration);
        });
        next();
    };
}
