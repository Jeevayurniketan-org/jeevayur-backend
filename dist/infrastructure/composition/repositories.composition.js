import { PrismaUserRepository } from '../repositories/prismaUser.repository.js';
import { PrismaCustomerRepository } from '../repositories/prismaCustomer.repository.js';
export function buildRepositories() {
    const userRepository = new PrismaUserRepository();
    const customerRepository = new PrismaCustomerRepository();
    return {
        userRepository,
        customerRepository,
    };
}
