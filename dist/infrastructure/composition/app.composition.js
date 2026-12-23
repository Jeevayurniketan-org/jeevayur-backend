import { env } from '../../config/environment.config.js';
import { ErrorMiddleware } from '../../shared/middlewares/error.middleware.js';
import { buildRepositories } from './repositories.composition.js';
import { buildServices } from './services.composition.js';
import { buildUseCases } from './useCases.composition.js';
import { buildControllers } from './controllers.composition.js';
import { buildRoutes } from './routes.composition.js';
export function buildComposition(config = env) {
    const repositories = buildRepositories();
    const services = buildServices(config);
    const useCases = buildUseCases(repositories, services);
    const controllers = buildControllers(useCases, repositories, services, config);
    const routes = buildRoutes(controllers, services, config);
    const errorMiddleware = new ErrorMiddleware(config);
    return {
        repositories,
        services,
        useCases,
        controllers,
        routes,
        routeDependencies: routes.routeDependencies,
        errorMiddleware,
    };
}
