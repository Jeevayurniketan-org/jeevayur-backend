import { Router, type RequestHandler } from 'express';
import { AppointmentController } from '../../controllers/appointment/appointment.controller.js';
import validate from '../../../shared/middlewares/validate-request.js';
import { APPOINTMENT_ROUTES } from '../../../shared/constants/index.js';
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

  if (authMiddleware) {
    router.get(APPOINTMENT_ROUTES.LIST, authMiddleware, appointmentController.getAppointments);
    router.post(APPOINTMENT_ROUTES.CREATE, validate(createAppointmentSchema), appointmentController.createAppointment);
    router.patch(APPOINTMENT_ROUTES.UPDATE_STATUS, authMiddleware, validate(updateAppointmentStatusSchema), appointmentController.updateStatus);
  } else {
    router.get(APPOINTMENT_ROUTES.LIST, appointmentController.getAppointments);
    router.post(APPOINTMENT_ROUTES.CREATE, validate(createAppointmentSchema), appointmentController.createAppointment);
    router.patch(APPOINTMENT_ROUTES.UPDATE_STATUS, validate(updateAppointmentStatusSchema), appointmentController.updateStatus);
  }

  return router;
}
