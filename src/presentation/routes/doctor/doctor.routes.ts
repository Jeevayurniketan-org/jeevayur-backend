import { Router } from 'express';
import type { DoctorRouteDependencies } from '../../types/doctor/doctor.types.js';
import { roleMiddleware } from '../../../shared/middlewares/role.middleware.js';
import { DOCTOR_ROUTES } from '../../../shared/constants/index.js';

export function buildDoctorRoutes(deps: DoctorRouteDependencies): Router {
  const router = Router();

  if (deps.authMiddleware) {
    router.use(deps.authMiddleware);
    router.use(roleMiddleware('doctor', 'admin'));
  }

  router.get(DOCTOR_ROUTES.DASHBOARD, deps.doctorController.getDashboard);
  return router;
}

