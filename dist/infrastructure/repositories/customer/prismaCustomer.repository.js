import { CustomerMapper } from '../../mappers/customer/customer.mapper.js';
import { db } from '../../../shared/database/client.js';
export class PrismaCustomerRepository {
    async findById(id) {
        const record = await db.user.findFirst({ where: { id, role: 'PATIENT' } });
        if (!record)
            return null;
        return CustomerMapper.toDomain(record);
    }
    async findByEmail(email) {
        const record = await db.user.findFirst({ where: { email, role: 'PATIENT' } });
        if (!record)
            return null;
        return CustomerMapper.toDomain(record);
    }
}
