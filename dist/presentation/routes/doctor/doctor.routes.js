import { Router } from 'express';
import { roleMiddleware } from '../../../shared/middlewares/role.middleware.js';
import { DOCTOR_ROUTES } from '../../../shared/constants/index.js';
export function buildDoctorRoutes(deps) {
    const router = Router();
    router.use(deps.authMiddleware);
    router.use(roleMiddleware('doctor', 'admin'));
    router.get(DOCTOR_ROUTES.DASHBOARD, deps.doctorController.getDashboard);
    return router;
}
