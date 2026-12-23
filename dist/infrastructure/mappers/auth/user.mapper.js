import { User } from '../../../domain/entities/auth/user.entity.js';
const roleMap = {
    PATIENT: 'patient',
    DOCTOR: 'doctor',
    ADMIN: 'admin',
};
const reverseRoleMap = {
    patient: 'PATIENT',
    doctor: 'DOCTOR',
    admin: 'ADMIN',
};
export class UserMapper {
    static toDomain(record) {
        return new User(record.id, record.name, record.email, record.passwordHash, roleMap[record.role] ?? 'patient', record.createdAt, record.passwordResetToken, record.passwordResetExpiresAt, record.phone);
    }
    static toDto(user) {
        return {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            createdAt: user.createdAt,
            phone: user.phone ?? null,
        };
    }
    static toPersistence(user) {
        return {
            ...(user.id ? { id: user.id } : {}),
            name: user.name,
            email: user.email,
            passwordHash: user.passwordHash,
            role: reverseRoleMap[user.role] ?? 'PATIENT',
            passwordResetToken: user.passwordResetToken ?? null,
            passwordResetExpiresAt: user.passwordResetExpiresAt ?? null,
            phone: user.phone ?? null,
        };
    }
}
