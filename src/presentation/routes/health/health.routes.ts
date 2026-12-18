import { Router } from 'express';
import type { HealthRouteDependencies } from '../../types/health/health.types.js';
import { HEALTH_ROUTES } from '../../../shared/constants/index.js';

export function buildHealthRoutes(deps: HealthRouteDependencies): Router {
  const router = Router();
  router.get(HEALTH_ROUTES.CHECK, deps.healthController.check);
  return router;
}

