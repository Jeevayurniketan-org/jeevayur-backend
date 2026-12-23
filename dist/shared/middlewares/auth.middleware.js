import { ApplicationError } from '../errors/applicationError.js';
function extractToken(req, cookieName) {
    const authHeader = req.headers.authorization;
    if (authHeader) {
        const [scheme, token] = authHeader.split(' ');
        if (scheme && scheme.toLowerCase() === 'bearer' && token) {
            return token.trim();
        }
    }
    const cookieToken = req.cookies?.[cookieName] || req.signedCookies?.[cookieName];
    if (typeof cookieToken === 'string' && cookieToken.trim().length > 0) {
        return cookieToken.trim();
    }
    return null;
}
export function createAuthMiddleware(tokens, cookieName, sessionRepository, _refreshCookieName) {
    return async (req, _res, next) => {
        const token = extractToken(req, cookieName);
        if (!token) {
            next(new ApplicationError('UNAUTHORIZED', 'Authentication required', 'AUTHENTICATION'));
            return;
        }
        try {
            req.auth = tokens.verify(token);
            if (sessionRepository && req.auth) {
                if (req.auth.sessionId) {
                    const session = await sessionRepository.findById(req.auth.sessionId);
                    if (!session) {
                        next(new ApplicationError('SESSION_REVOKED', 'Session has been revoked or signed out', 'AUTHENTICATION'));
                        return;
                    }
                }
                else if (req.auth.userId) {
                    const userSessions = await sessionRepository.findByUserId(req.auth.userId);
                    if (userSessions.length === 0) {
                        next(new ApplicationError('SESSION_REVOKED', 'Session has been revoked or signed out', 'AUTHENTICATION'));
                        return;
                    }
                }
            }
            next();
        }
        catch {
            next(new ApplicationError('INVALID_TOKEN', 'Invalid or expired token', 'AUTHENTICATION'));
        }
    };
}
