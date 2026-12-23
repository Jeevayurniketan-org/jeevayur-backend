import { CheckHealthUseCase } from '../../application/use-cases/system/checkHealth.useCase.js';
export function buildHealthUseCases() {
    return {
        checkHealthUseCase: new CheckHealthUseCase(),
    };
}
