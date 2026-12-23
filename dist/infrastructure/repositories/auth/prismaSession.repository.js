import { SessionMapper } from '../../mappers/auth/session.mapper.js';
import { db } from '../../../shared/database/client.js';
export class PrismaSessionRepository {
    async create(params) {
        const record = await db.session.create({
            data: {
                ...(params.id ? { id: params.id } : {}),
                userId: params.userId,
                tokenHash: params.tokenHash,
                ipAddress: params.ipAddress,
                city: params.city ?? null,
                country: params.country ?? null,
                device: params.device ?? null,
            },
        });
        return SessionMapper.toDomain(record);
    }
    async findByTokenHash(tokenHash) {
        const record = await db.session.findUnique({
            where: { tokenHash },
        });
        if (!record)
            return null;
        return SessionMapper.toDomain(record);
    }
    async findById(id) {
        const record = await db.session.findUnique({
            where: { id },
        });
        if (!record)
            return null;
        return SessionMapper.toDomain(record);
    }
    async findByUserId(userId) {
        const records = await db.session.findMany({
            where: { userId },
            orderBy: { lastActiveAt: 'desc' },
        });
        return records.map(SessionMapper.toDomain);
    }
    async updateTokenHash(id, newTokenHash) {
        await db.session.update({
            where: { id },
            data: {
                tokenHash: newTokenHash,
                lastActiveAt: new Date(),
            },
        });
    }
    async updateLastActive(id) {
        await db.session.update({
            where: { id },
            data: {
                lastActiveAt: new Date(),
            },
        });
    }
    async deleteByTokenHash(tokenHash) {
        await db.session.deleteMany({
            where: { tokenHash },
        });
    }
    async deleteById(id) {
        await db.session.delete({
            where: { id },
        });
    }
    async deleteByUserId(userId) {
        await db.session.deleteMany({
            where: { userId },
        });
    }
}
