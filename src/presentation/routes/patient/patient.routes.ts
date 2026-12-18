import { Router, type RequestHandler } from 'express';
import { PatientController } from '../../controllers/patient/patient.controller.js';
import { PATIENT_ROUTES } from '../../../shared/constants/index.js';
import { roleMiddleware } from '../../../shared/middlewares/role.middleware.js';

export interface PatientRouteDependencies {
  patientController: PatientController;
  authMiddleware?: RequestHandler;
}

export function buildPatientRoutes(deps: PatientRouteDependencies): Router {
  const router = Router();
  const { patientController, authMiddleware } = deps;

  const protectMiddlewares: RequestHandler[] = [];
  if (authMiddleware) {
    protectMiddlewares.push(authMiddleware);
    protectMiddlewares.push(roleMiddleware('doctor', 'admin') as RequestHandler);
  }

  router.get(PATIENT_ROUTES.LIST, ...protectMiddlewares, patientController.getPatients);
  router.post(PATIENT_ROUTES.CREATE, ...protectMiddlewares, patientController.createPatient);
  router.patch(PATIENT_ROUTES.UPDATE_STATUS, ...protectMiddlewares, patientController.updatePatientStatus);
  router.put(PATIENT_ROUTES.UPDATE_STATUS, ...protectMiddlewares, patientController.updatePatientStatus);

  return router;
}
