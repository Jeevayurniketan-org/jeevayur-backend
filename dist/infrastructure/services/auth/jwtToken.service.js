import jwt from 'jsonwebtoken';
import { ApplicationError } from '../../../shared/errors/applicationError.js';
export class JwtTokenService {
    accessTokenSecret;
    refreshTokenSecret;
    accessTokenExpiresIn;
    refreshTokenExpiresIn;
    constructor(options) {
        if (typeof options === 'string') {
            this.accessTokenSecret = options;
            this.refreshTokenSecret = `${options}-refresh`;
            this.accessTokenExpiresIn = '15m';
            this.refreshTokenExpiresIn = '7d';
        }
        else {
            this.accessTokenSecret = options.accessTokenSecret;
            this.refreshTokenSecret = options.refreshTokenSecret;
            this.accessTokenExpiresIn = options.accessTokenExpiresIn || '15m';
            this.refreshTokenExpiresIn = options.refreshTokenExpiresIn || '7d';
        }
    }
    generate(payload) {
        return jwt.sign({ role: payload.role, type: 'access', sessionId: payload.sessionId }, this.accessTokenSecret, {
            subject: String(payload.userId),
            expiresIn: this.accessTokenExpiresIn,
        });
    }
    generateRefreshToken(payload) {
        return jwt.sign({ role: payload.role, type: 'refresh' }, this.refreshTokenSecret, {
            subject: String(payload.userId),
            expiresIn: this.refreshTokenExpiresIn,
        });
    }
    verify(token) {
        try {
            const decoded = jwt.verify(token, this.accessTokenSecret);
            if (!decoded.sub || !decoded.role)
                throw new Error('Invalid token payload');
            if (decoded.type && decoded.type !== 'access')
                throw new Error('Invalid token type');
            return { userId: Number(decoded.sub), role: decoded.role, sessionId: decoded.sessionId };
        }
        catch {
            throw new ApplicationError('INVALID_TOKEN', 'Invalid or expired access token', 'AUTHENTICATION');
        }
    }
    verifyRefreshToken(token) {
        try {
            const decoded = jwt.verify(token, this.refreshTokenSecret);
            if (!decoded.sub || !decoded.role)
                throw new Error('Invalid token payload');
            if (decoded.type !== 'refresh')
                throw new Error('Token is not a refresh token');
            return { userId: Number(decoded.sub), role: decoded.role };
        }
        catch {
            throw new ApplicationError('INVALID_TOKEN', 'Invalid or expired refresh token', 'AUTHENTICATION');
        }
    }
}
