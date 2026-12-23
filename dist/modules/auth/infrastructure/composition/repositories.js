import { PrismaUserRepository } from '../repositories/prismaUser.repository.js';
export function buildAuthRepositories() {
    return {
        userRepository: new PrismaUserRepository(),
    };
}
