import { AuthController } from '../../presentation/controllers/auth/auth.controller.js';
import { DoctorController } from '../../presentation/controllers/doctor/doctor.controller.js';
import { HealthController } from '../../presentation/controllers/health.controller.js';
export function buildControllers(useCases, repositories, services, config) {
    const authController = new AuthController(useCases.loginUseCase, useCases.refreshTokenUseCase, services.cookieService, config, repositories.userRepository);
    const doctorController = new DoctorController(useCases.loginUseCase);
    const healthController = new HealthController();
    return {
        authController,
        doctorController,
        healthController,
    };
}
