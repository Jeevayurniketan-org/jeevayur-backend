import { randomBytes } from 'node:crypto';
export class TemporaryTokenService {
    store = new Map();
    async signAccessToken(payload) {
        const token = randomBytes(24).toString('hex');
        this.store.set(token, { sub: payload.userId, role: payload.role, type: 'access' });
        return token;
    }
    async signRefreshToken(payload) {
        const token = randomBytes(32).toString('hex');
        this.store.set(token, { sub: payload.userId, role: payload.role, type: 'refresh' });
        return token;
    }
    verifyAccessToken(token) {
        const payload = this.store.get(token);
        if (!payload || payload.type !== 'access')
            throw new Error('Invalid or expired access token');
        return { userId: payload.sub, role: payload.role };
    }
    verifyRefreshToken(token) {
        const payload = this.store.get(token);
        if (!payload || payload.type !== 'refresh')
            throw new Error('Invalid or expired refresh token');
        return { userId: payload.sub, role: payload.role };
    }
    async sign(payload) {
        return this.signAccessToken({ userId: payload.sub, role: payload.role });
    }
    verify(token) {
        return this.verifyAccessToken(token);
    }
}
