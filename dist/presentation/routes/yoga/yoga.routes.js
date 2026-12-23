import { Router } from 'express';
import validate from '../../../shared/middlewares/validate-request.js';
import { YOGA_ROUTES } from '../../../shared/constants/index.js';
import { roleMiddleware } from '../../../shared/middlewares/role.middleware.js';
import { createYogaSessionSchema, updateYogaSessionSchema, queryYogaSchema, } from '../../validators/yoga/yoga.schema.js';
export function buildYogaRoutes(yogaController, authMiddleware) {
    const router = Router();
    const protectMiddlewares = [
        authMiddleware,
        roleMiddleware('doctor', 'admin'),
    ];
    router.get(YOGA_ROUTES.LIST, validate(queryYogaSchema), yogaController.getYogaSessions);
    router.get(YOGA_ROUTES.GET_BY_ID, yogaController.getYogaSessionById);
    router.post(YOGA_ROUTES.CREATE, ...protectMiddlewares, validate(createYogaSessionSchema), yogaController.createYogaSession);
    router.put(YOGA_ROUTES.UPDATE, ...protectMiddlewares, validate(updateYogaSessionSchema), yogaController.updateYogaSession);
    router.delete(YOGA_ROUTES.DELETE, ...protectMiddlewares, yogaController.deleteYogaSession);
    return router;
}
