import { UserMapper } from '../../../../infrastructure/mappers/auth/user.mapper.js';
import { ApplicationError } from '../../../../shared/errors/applicationError.js';
export class GetCurrentUserUseCase {
    userRepository;
    constructor(userRepository) {
        this.userRepository = userRepository;
    }
    async execute(input) {
        const user = await this.userRepository.findById(input.userId);
        if (!user) {
            throw new ApplicationError('USER_NOT_FOUND', 'User not found', 'NOT_FOUND');
        }
        return UserMapper.toDto(user);
    }
}
