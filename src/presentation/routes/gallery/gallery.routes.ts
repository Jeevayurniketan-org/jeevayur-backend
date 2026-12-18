import { Router, type RequestHandler } from 'express';
import type { GalleryController } from '../../controllers/gallery/gallery.controller.js';
import validate from '../../../shared/middlewares/validate-request.js';
import { uploadImageMiddleware } from '../../../shared/middlewares/upload.middleware.js';
import { GALLERY_ROUTES } from '../../../shared/constants/index.js';
import { roleMiddleware } from '../../../shared/middlewares/role.middleware.js';
import {
  createGalleryItemSchema,
  updateGalleryItemSchema,
  queryGallerySchema,
} from '../../validators/gallery/gallery.schema.js';

export function buildGalleryRoutes(
  galleryController: GalleryController,
  authMiddleware?: RequestHandler
): Router {
  const router = Router();

  const protectMiddlewares: RequestHandler[] = [];
  if (authMiddleware) {
    protectMiddlewares.push(authMiddleware);
    protectMiddlewares.push(roleMiddleware('doctor', 'admin') as RequestHandler);
  }

  router.get(GALLERY_ROUTES.IMAGE, galleryController.getImage);
  router.get(GALLERY_ROUTES.LIST, validate(queryGallerySchema), galleryController.getGallery);
  router.post(GALLERY_ROUTES.CREATE, ...protectMiddlewares, uploadImageMiddleware, validate(createGalleryItemSchema), galleryController.createGalleryItem);
  router.post(GALLERY_ROUTES.RESET_DEFAULTS, ...protectMiddlewares, galleryController.resetDefaults);
  router.put(GALLERY_ROUTES.UPDATE, ...protectMiddlewares, uploadImageMiddleware, validate(updateGalleryItemSchema), galleryController.updateGalleryItem);
  router.delete(GALLERY_ROUTES.DELETE, ...protectMiddlewares, galleryController.deleteGalleryItem);

  return router;
}
