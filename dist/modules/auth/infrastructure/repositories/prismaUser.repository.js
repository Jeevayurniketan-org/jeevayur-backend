import { UserMapper } from '../mappers/user.mapper.js';
import { db } from '../../../../shared/database/client.js';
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
}
