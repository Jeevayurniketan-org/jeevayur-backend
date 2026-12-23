import { ApplicationError } from '../errors/applicationError.js';
export function roleMiddleware(...allowedRoles) {
    return (req, _res, next) => {
        if (!req.auth) {
            next(new ApplicationError('UNAUTHORIZED', 'Authentication required', 'AUTHENTICATION'));
            return;
        }
        if (!allowedRoles.includes(req.auth.role)) {
            next(new ApplicationError('FORBIDDEN', 'Access forbidden', 'AUTHORIZATION'));
            return;
        }
        next();
    };
}
export const requireRole = roleMiddleware;
