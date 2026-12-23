import { User } from '../../../domain/auth/entities/user.entity.js';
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
        return new User(record.id, record.name, record.email, record.passwordHash, roleMap[record.role] ?? 'patient', record.createdAt);
    }
    static toDto(user) {
        return {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            createdAt: user.createdAt,
        };
    }
    static toPersistence(user) {
        return {
            ...(user.id ? { id: user.id } : {}),
            name: user.name,
            email: user.email,
            passwordHash: user.passwordHash,
            role: reverseRoleMap[user.role] ?? 'PATIENT',
        };
    }
}
