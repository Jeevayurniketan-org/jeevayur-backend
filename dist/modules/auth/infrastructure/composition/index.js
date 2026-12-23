import { buildAuthRepositories } from './repositories.js';
import { buildAuthServices } from './services.js';
import { buildAuthUseCases } from './useCases.js';
import { buildAuthControllers } from './controllers.js';
import { buildAuthRoutes } from '../../presentation/routes/auth.routes.js';
import { createAuthMiddleware } from '../../../../shared/middlewares/auth.middleware.js';
export function buildAuthModule(config) {
    const repositories = buildAuthRepositories();
    const services = buildAuthServices(config);
    const useCases = buildAuthUseCases(repositories, services);
    const controllers = buildAuthControllers(useCases, services, repositories, config);
    const authMiddleware = createAuthMiddleware(services.jwtService, config.authCookieName);
    const router = buildAuthRoutes({
        authController: controllers.authController,
        authMiddleware,
    });
    return {
        repositories,
        services,
        useCases,
        controllers,
        router,
    };
}
export * from './repositories.js';
export * from './services.js';
export * from './useCases.js';
export * from './controllers.js';
