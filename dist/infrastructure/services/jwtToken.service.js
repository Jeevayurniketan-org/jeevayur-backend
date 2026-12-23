import jwt from 'jsonwebtoken';
import { AppError } from '../../shared/errors/app.error.js';
import { StatusMessage } from '../../shared/errors/status.mapper.js';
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
    async signAccessToken(payload) {
        return jwt.sign({ role: payload.role, type: 'access' }, this.accessTokenSecret, {
            subject: String(payload.userId),
            expiresIn: this.accessTokenExpiresIn,
        });
    }
    async signRefreshToken(payload) {
        return jwt.sign({ role: payload.role, type: 'refresh' }, this.refreshTokenSecret, {
            subject: String(payload.userId),
            expiresIn: this.refreshTokenExpiresIn,
        });
    }
    verifyAccessToken(token) {
        try {
            const decoded = jwt.verify(token, this.accessTokenSecret);
            if (!decoded.sub || !decoded.role)
                throw new Error('Invalid token payload');
            if (decoded.type && decoded.type !== 'access')
                throw new Error('Invalid token type');
            return { userId: Number(decoded.sub), role: decoded.role };
        }
        catch {
            throw new AppError(StatusMessage.UNAUTHORIZED, 'Invalid or expired access token');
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
            throw new AppError(StatusMessage.UNAUTHORIZED, 'Invalid or expired refresh token');
        }
    }
    async sign(payload) {
        return this.signAccessToken({ userId: payload.sub, role: payload.role });
    }
    verify(token) {
        return this.verifyAccessToken(token);
    }
}
