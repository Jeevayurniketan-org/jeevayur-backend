import { Router } from 'express';
import { roleMiddleware } from '../../../../shared/middlewares/role.middleware.js';
export function buildDoctorRoutes(deps) {
    const router = Router();
    if (deps.authMiddleware) {
        router.use(deps.authMiddleware);
        router.use(roleMiddleware('doctor', 'admin'));
    }
    router.get('/dashboard', deps.doctorController.getDashboard);
    return router;
}
