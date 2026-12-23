import { GetDoctorDashboardUseCase } from '../../application/use-cases/doctor/dashboard/getDoctorDashboard.useCase.js';
import { DoctorController } from '../../presentation/controllers/doctor/doctor.controller.js';
import { buildDoctorRoutes } from '../../presentation/routes/doctor/doctor.routes.js';
export function buildDoctorComposition(authMiddleware) {
    const getDashboardUseCase = new GetDoctorDashboardUseCase();
    const doctorController = new DoctorController(getDashboardUseCase);
    const router = buildDoctorRoutes({
        doctorController,
        authMiddleware,
    });
    return {
        getDashboardUseCase,
        doctorController,
        router,
    };
}
