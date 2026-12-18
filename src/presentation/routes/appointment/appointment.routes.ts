import { Router, type RequestHandler } from 'express';
import { AppointmentController } from '../../controllers/appointment/appointment.controller.js';
import validate from '../../../shared/middlewares/validate-request.js';
import { APPOINTMENT_ROUTES } from '../../../shared/constants/index.js';
import { roleMiddleware } from '../../../shared/middlewares/role.middleware.js';
import {
  createAppointmentSchema,
  updateAppointmentStatusSchema,
} from '../../validators/appointment/appointment.validator.js';

export interface AppointmentRouteDependencies {
  appointmentController: AppointmentController;
  authMiddleware?: RequestHandler;
}

export function buildAppointmentRoutes(deps: AppointmentRouteDependencies): Router {
  const router = Router();
  const { appointmentController, authMiddleware } = deps;

  const protectMiddlewares: RequestHandler[] = [];
  if (authMiddleware) {
    protectMiddlewares.push(authMiddleware);
    protectMiddlewares.push(roleMiddleware('doctor', 'admin') as RequestHandler);
  }

  router.get(APPOINTMENT_ROUTES.LIST, ...protectMiddlewares, appointmentController.getAppointments);
  router.post(APPOINTMENT_ROUTES.CREATE, validate(createAppointmentSchema), appointmentController.createAppointment);
  router.patch(APPOINTMENT_ROUTES.UPDATE_STATUS, ...protectMiddlewares, validate(updateAppointmentStatusSchema), appointmentController.updateStatus);

  return router;
}
