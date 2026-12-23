import { HealthController } from '../../presentation/controllers/health.controller.js';
export function buildHealthControllers(useCases) {
    return {
        healthController: new HealthController(useCases.checkHealthUseCase),
    };
}
