import { Router } from 'express';
import validate from '../../../shared/middlewares/validate-request.js';
import { APPOINTMENT_ROUTES } from '../../../shared/constants/index.js';
import { roleMiddleware } from '../../../shared/middlewares/role.middleware.js';
import { createAppointmentSchema, updateAppointmentStatusSchema, } from '../../validators/appointment/appointment.validator.js';
export function buildAppointmentRoutes(deps) {
    const router = Router();
    const { appointmentController, authMiddleware } = deps;
    const protectMiddlewares = [
        authMiddleware,
        roleMiddleware('doctor', 'admin'),
    ];
    router.get(APPOINTMENT_ROUTES.LIST, ...protectMiddlewares, appointmentController.getAppointments);
    router.post(APPOINTMENT_ROUTES.CREATE, validate(createAppointmentSchema), appointmentController.createAppointment);
    router.patch(APPOINTMENT_ROUTES.UPDATE_STATUS, ...protectMiddlewares, validate(updateAppointmentStatusSchema), appointmentController.updateStatus);
    return router;
}
