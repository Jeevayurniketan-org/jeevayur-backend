import { Router } from 'express';
import { HEALTH_ROUTES } from '../../../shared/constants/index.js';
export function buildHealthRoutes(deps) {
    const router = Router();
    router.get(HEALTH_ROUTES.CHECK, deps.healthController.check);
    return router;
}
