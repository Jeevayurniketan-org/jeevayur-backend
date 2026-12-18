import { Router } from 'express';
import type { YogaController } from '../../controllers/yoga/yoga.controller.js';
import validate from '../../../shared/middlewares/validate-request.js';
import { YOGA_ROUTES } from '../../../shared/constants/index.js';
import {
  createYogaSessionSchema,
  updateYogaSessionSchema,
  queryYogaSchema,
} from '../../validators/yoga/yoga.schema.js';

export function buildYogaRoutes(yogaController: YogaController): Router {
  const router = Router();

  router.get(YOGA_ROUTES.LIST, validate(queryYogaSchema), yogaController.getYogaSessions);
  router.get(YOGA_ROUTES.GET_BY_ID, yogaController.getYogaSessionById);
  router.post(YOGA_ROUTES.CREATE, validate(createYogaSessionSchema), yogaController.createYogaSession);
  router.put(YOGA_ROUTES.UPDATE, validate(updateYogaSessionSchema), yogaController.updateYogaSession);
  router.delete(YOGA_ROUTES.DELETE, yogaController.deleteYogaSession);

  return router;
}
