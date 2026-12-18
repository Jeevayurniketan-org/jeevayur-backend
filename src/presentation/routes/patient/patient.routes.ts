import { Router, type RequestHandler } from 'express';
import { PatientController } from '../../controllers/patient/patient.controller.js';
import { PATIENT_ROUTES } from '../../../shared/constants/index.js';

export interface PatientRouteDependencies {
  patientController: PatientController;
  authMiddleware?: RequestHandler;
}

export function buildPatientRoutes(deps: PatientRouteDependencies): Router {
  const router = Router();
  const { patientController, authMiddleware } = deps;

  const optionalAuth: RequestHandler = (req, res, next) => {
    if (authMiddleware) {
      authMiddleware(req, res, () => {
        next();
      });
    } else {
      next();
    }
  };

  router.get(PATIENT_ROUTES.LIST, optionalAuth, patientController.getPatients);
  router.post(PATIENT_ROUTES.CREATE, optionalAuth, patientController.createPatient);
  router.patch(PATIENT_ROUTES.UPDATE_STATUS, optionalAuth, patientController.updatePatientStatus);
  router.put(PATIENT_ROUTES.UPDATE_STATUS, optionalAuth, patientController.updatePatientStatus);

  return router;
}
