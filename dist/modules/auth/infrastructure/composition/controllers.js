import { AuthController } from '../../presentation/controllers/auth.controller.js';
export function buildAuthControllers(useCases, services, repositories, config) {
    return {
        authController: new AuthController(useCases.loginUseCase, useCases.refreshTokenUseCase, services.cookieService, config, repositories.userRepository),
    };
}
