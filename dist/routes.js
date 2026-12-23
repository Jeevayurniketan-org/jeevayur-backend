import { Router } from 'express';
export function createRootRouter(route) {
    const router = Router();
    router.use('/auth', route.authRoutes);
    router.use('/doctor', route.doctorRoutes);
    router.use('/health', route.healthRoutes);
    if (route.customerRoutes) {
        router.use('/customer', route.customerRoutes);
    }
    return router;
}
