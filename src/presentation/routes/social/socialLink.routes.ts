import { Router, type RequestHandler } from 'express';
import { SocialLinkController } from '../../controllers/social/socialLink.controller.js';
import { roleMiddleware } from '../../../shared/middlewares/role.middleware.js';
import { SOCIAL_LINK_ROUTES } from '../../../shared/constants/index.js';

export interface SocialLinkRouteDependencies {
  socialLinkController: SocialLinkController;
  authMiddleware?: RequestHandler;
}

export function buildSocialLinkRoutes(deps: SocialLinkRouteDependencies): Router {
  const router = Router();
  const { socialLinkController, authMiddleware } = deps;

  router.get(SOCIAL_LINK_ROUTES.LIST, socialLinkController.getSocialLinks);

  const protectMiddlewares: RequestHandler[] = [];
  if (authMiddleware) {
    protectMiddlewares.push(authMiddleware);
    protectMiddlewares.push(roleMiddleware('doctor', 'admin') as RequestHandler);
  }

  router.put(SOCIAL_LINK_ROUTES.LIST, ...protectMiddlewares, socialLinkController.bulkSaveSocialLinks);
  router.post(SOCIAL_LINK_ROUTES.CREATE, ...protectMiddlewares, socialLinkController.createSocialLink);
  router.put(SOCIAL_LINK_ROUTES.UPDATE, ...protectMiddlewares, socialLinkController.updateSocialLink);
  router.delete(SOCIAL_LINK_ROUTES.DELETE, ...protectMiddlewares, socialLinkController.deleteSocialLink);

  return router;
}

