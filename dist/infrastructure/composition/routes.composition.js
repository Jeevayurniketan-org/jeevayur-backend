import { createAuthMiddleware } from '../../shared/middlewares/auth.middleware.js';
import { AuthRoutes } from '../../presentation/routes/auth/auth.routes.js';
import { DoctorRoutes } from '../../presentation/routes/doctor/doctor.routes.js';
import { HealthRoutes } from '../../presentation/routes/health.routes.js';
export function buildRoutes(controllers, services, config) {
    const authMiddleware = createAuthMiddleware(services.tokenService, config.authCookieName);
    const healthRoutes = new HealthRoutes(controllers.healthController);
    const authRoutes = new AuthRoutes(controllers.authController, services.tokenService, config);
    const doctorRoutes = new DoctorRoutes(controllers.doctorController, authMiddleware);
    const routeDependencies = {
        authRoutes: authRoutes.router,
        doctorRoutes: doctorRoutes.router,
        healthRoutes: healthRoutes.router,
    };
    return {
        authRoutes,
        doctorRoutes,
        healthRoutes,
        routeDependencies,
    };
}
