import { UserMapper } from '../../../infrastructure/mappers/user.mapper.js';
import { AppError } from '../../../shared/errors/app.error.js';
import { StatusMessage } from '../../../shared/errors/status.mapper.js';
export class RefreshTokenUseCase {
    tokenService;
    userRepository;
    constructor(tokenService, userRepository) {
        this.tokenService = tokenService;
        this.userRepository = userRepository;
    }
    async execute(input) {
        if (!input.refreshToken) {
            throw new AppError(StatusMessage.UNAUTHORIZED, 'Refresh token required');
        }
        const payload = this.tokenService.verifyRefreshToken(input.refreshToken);
        let user = {
            id: payload.userId,
            email: '',
            name: '',
            role: payload.role,
        };
        if (this.userRepository) {
            const existingUser = await this.userRepository.findById(payload.userId);
            if (!existingUser) {
                throw new AppError(StatusMessage.UNAUTHORIZED, 'User no longer exists');
            }
            user = UserMapper.toAuthenticatedUser(existingUser);
        }
        const tokenPayload = {
            userId: payload.userId,
            role: payload.role,
        };
        const newAccessToken = await this.tokenService.signAccessToken(tokenPayload);
        const newRefreshToken = await this.tokenService.signRefreshToken(tokenPayload);
        return {
            user,
            accessToken: newAccessToken,
            refreshToken: newRefreshToken,
        };
    }
}
