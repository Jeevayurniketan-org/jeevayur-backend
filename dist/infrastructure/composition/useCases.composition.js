import { LoginUseCase } from '../../application/use-cases/auth/login.use-case.js';
import { RefreshTokenUseCase } from '../../application/use-cases/auth/refresh-token.use-case.js';
export function buildUseCases(repositories, services) {
    const loginUseCase = new LoginUseCase(repositories.userRepository, services.passwordService, services.tokenService);
    const refreshTokenUseCase = new RefreshTokenUseCase(services.tokenService, repositories.userRepository);
    return {
        loginUseCase,
        refreshTokenUseCase,
    };
}
