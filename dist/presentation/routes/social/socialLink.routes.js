import { Router } from 'express';
import { roleMiddleware } from '../../../shared/middlewares/role.middleware.js';
import { SOCIAL_LINK_ROUTES } from '../../../shared/constants/index.js';
export function buildSocialLinkRoutes(deps) {
    const router = Router();
    const { socialLinkController, authMiddleware } = deps;
    router.get(SOCIAL_LINK_ROUTES.LIST, socialLinkController.getSocialLinks);
    const protectMiddlewares = [
        authMiddleware,
        roleMiddleware('doctor', 'admin'),
    ];
    router.post(SOCIAL_LINK_ROUTES.CREATE, ...protectMiddlewares, socialLinkController.createSocialLink);
    router.put(SOCIAL_LINK_ROUTES.LIST, ...protectMiddlewares, socialLinkController.bulkSaveSocialLinks);
    router.put(SOCIAL_LINK_ROUTES.UPDATE, ...protectMiddlewares, socialLinkController.updateSocialLink);
    router.delete(SOCIAL_LINK_ROUTES.DELETE, ...protectMiddlewares, socialLinkController.deleteSocialLink);
    return router;
}
