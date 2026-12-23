import { buildHealthUseCases } from './useCases.js';
import { buildHealthControllers } from './controllers.js';
import { buildHealthRoutes } from '../../presentation/routes/health.routes.js';
export function buildHealthModule() {
    const useCases = buildHealthUseCases();
    const controllers = buildHealthControllers(useCases);
    const router = buildHealthRoutes({
        healthController: controllers.healthController,
    });
    return {
        useCases,
        controllers,
        router,
    };
}
export * from './useCases.js';
export * from './controllers.js';
