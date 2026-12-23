import { BaseRepository } from '../../shared/repositories/base.repository.js';
import prisma from '../database/prisma.js';
export class PrismaCustomerRepository extends BaseRepository {
    async findById(id) {
        const user = await prisma.user.findFirst({
            where: { id, role: 'PATIENT' },
        });
        if (!user)
            return null;
        return {
            id: user.id,
            name: user.name,
            email: user.email,
            createdAt: user.createdAt,
        };
    }
    async findByEmail(email) {
        const user = await prisma.user.findFirst({
            where: { email, role: 'PATIENT' },
        });
        if (!user)
            return null;
        return {
            id: user.id,
            name: user.name,
            email: user.email,
            createdAt: user.createdAt,
        };
    }
    async findAll() {
        const users = await prisma.user.findMany({
            where: { role: 'PATIENT' },
            orderBy: { createdAt: 'desc' },
        });
        return users.map((user) => ({
            id: user.id,
            name: user.name,
            email: user.email,
            createdAt: user.createdAt,
        }));
    }
}
