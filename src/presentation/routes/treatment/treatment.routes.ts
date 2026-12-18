import { Router } from 'express';
import { TreatmentController } from '../../controllers/treatment/treatment.controller.js';
import { TREATMENT_ROUTES } from '../../../shared/constants/index.js';

export function buildTreatmentRoutes(treatmentController: TreatmentController): Router {
  const router = Router();
  router.get(TREATMENT_ROUTES.LIST, treatmentController.getTreatments);
  router.get(TREATMENT_ROUTES.FAQS, treatmentController.getFaqs);
  return router;
}
