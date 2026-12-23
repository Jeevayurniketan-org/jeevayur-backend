import { Router } from 'express';
import { TREATMENT_ROUTES } from '../../../shared/constants/index.js';
export function buildTreatmentRoutes(treatmentController) {
    const router = Router();
    router.get(TREATMENT_ROUTES.LIST, treatmentController.getTreatments);
    router.get(TREATMENT_ROUTES.FAQS, treatmentController.getFaqs);
    return router;
}
