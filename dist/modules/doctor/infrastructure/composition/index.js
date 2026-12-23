import { buildDoctorUseCases } from './useCases.js';
import { buildDoctorControllers } from './controllers.js';
import { buildDoctorRoutes } from '../../presentation/routes/doctor.routes.js';
export function buildDoctorModule(authMiddleware) {
    const useCases = buildDoctorUseCases();
    const controllers = buildDoctorControllers(useCases);
    const router = buildDoctorRoutes({
        doctorController: controllers.doctorController,
        authMiddleware,
    });
    return {
        useCases,
        controllers,
        router,
    };
}
export * from './useCases.js';
export * from './controllers.js';
