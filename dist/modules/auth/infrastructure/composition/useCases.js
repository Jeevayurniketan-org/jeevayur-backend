import { LoginUseCase } from '../../application/use-cases/authentication/login.useCase.js';
import { RefreshTokenUseCase } from '../../application/use-cases/tokens/refreshToken.useCase.js';
export function buildAuthUseCases(repositories, services) {
    return {
        loginUseCase: new LoginUseCase(repositories.userRepository, services.passwordHasher, services.jwtService),
        refreshTokenUseCase: new RefreshTokenUseCase(services.jwtService, repositories.userRepository),
    };
}
