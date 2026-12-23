import { UserMapper } from '../../mappers/auth/user.mapper.js';
import { db } from '../../../shared/database/client.js';
export class PrismaUserRepository {
    async findById(id) {
        const record = await db.user.findUnique({ where: { id } });
        if (!record)
            return null;
        return UserMapper.toDomain(record);
    }
    async findByEmail(email) {
        const record = await db.user.findUnique({ where: { email } });
        if (!record)
            return null;
        return UserMapper.toDomain(record);
    }
    async findByPasswordResetToken(tokenHash) {
        const record = await db.user.findFirst({
            where: { passwordResetToken: tokenHash },
        });
        if (!record)
            return null;
        return UserMapper.toDomain(record);
    }
    async setPasswordResetToken(userId, tokenHash, expiresAt) {
        await db.user.update({
            where: { id: userId },
            data: {
                passwordResetToken: tokenHash,
                passwordResetExpiresAt: expiresAt,
            },
        });
    }
    async updatePassword(userId, newPasswordHash) {
        await db.user.update({
            where: { id: userId },
            data: {
                passwordHash: newPasswordHash,
                passwordResetToken: null,
                passwordResetExpiresAt: null,
            },
        });
    }
    async updateProfile(userId, data) {
        const updated = await db.user.update({
            where: { id: userId },
            data: {
                ...(data.name !== undefined ? { name: data.name } : {}),
                ...(data.email !== undefined ? { email: data.email } : {}),
                ...(data.phone !== undefined ? { phone: data.phone } : {}),
            },
        });
        return UserMapper.toDomain(updated);
    }
}
