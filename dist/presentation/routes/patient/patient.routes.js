import { Router } from 'express';
import { PATIENT_ROUTES } from '../../../shared/constants/index.js';
import { roleMiddleware } from '../../../shared/middlewares/role.middleware.js';
export function buildPatientRoutes(deps) {
    const router = Router();
    const { patientController, authMiddleware } = deps;
    const protectMiddlewares = [
        authMiddleware,
        roleMiddleware('doctor', 'admin'),
    ];
    router.get(PATIENT_ROUTES.LIST, ...protectMiddlewares, patientController.getPatients);
    router.post(PATIENT_ROUTES.CREATE, ...protectMiddlewares, patientController.createPatient);
    router.patch(PATIENT_ROUTES.UPDATE_STATUS, ...protectMiddlewares, patientController.updatePatientStatus);
    router.put(PATIENT_ROUTES.UPDATE_STATUS, ...protectMiddlewares, patientController.updatePatientStatus);
    return router;
}
