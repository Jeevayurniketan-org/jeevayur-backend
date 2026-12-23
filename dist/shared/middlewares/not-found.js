import { ApplicationError } from '../errors/applicationError.js';
export function notFoundHandler(req, _res, next) {
    next(new ApplicationError('NOT_FOUND', `Cannot ${req.method} ${req.originalUrl}`, 'NOT_FOUND'));
}
