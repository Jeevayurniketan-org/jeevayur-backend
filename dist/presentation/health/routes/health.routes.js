import { Router } from 'express';
export function buildHealthRoutes(deps) {
    const router = Router();
    router.get('/', deps.healthController.check);
    return router;
}
