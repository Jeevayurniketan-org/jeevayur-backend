import { container } from 'tsyringe';
import { PatientController } from '../../presentation/controllers/patient/patient.controller.js';
import { buildPatientRoutes } from '../../presentation/routes/patient/patient.routes.js';
import { TOKENS } from '../di/tokens.js';
export function buildPatientComposition(authMiddleware, existingRepository) {
    const repository = existingRepository ?? container.resolve(TOKENS.PatientRepository);
    const controller = container.resolve(PatientController);
    const router = buildPatientRoutes({
        patientController: controller,
        authMiddleware,
    });
    return {
        repository,
        controller,
        router,
    };
}
