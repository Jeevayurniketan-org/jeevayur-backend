import { Router } from 'express';
import type { GalleryController } from '../../controllers/gallery/gallery.controller.js';
import validate from '../../../shared/middlewares/validate-request.js';
import { uploadImageMiddleware } from '../../../shared/middlewares/upload.middleware.js';
import { GALLERY_ROUTES } from '../../../shared/constants/index.js';
import {
  createGalleryItemSchema,
  updateGalleryItemSchema,
  queryGallerySchema,
} from '../../validators/gallery/gallery.schema.js';

export function buildGalleryRoutes(galleryController: GalleryController): Router {
  const router = Router();

  router.get(GALLERY_ROUTES.IMAGE, galleryController.getImage);
  router.get(GALLERY_ROUTES.LIST, validate(queryGallerySchema), galleryController.getGallery);
  router.post(
    GALLERY_ROUTES.CREATE,
    uploadImageMiddleware,
    validate(createGalleryItemSchema),
    galleryController.createGalleryItem
  );
  router.put(
    GALLERY_ROUTES.UPDATE,
    uploadImageMiddleware,
    validate(updateGalleryItemSchema),
    galleryController.updateGalleryItem
  );
  router.delete(GALLERY_ROUTES.DELETE, galleryController.deleteGalleryItem);
  router.post(GALLERY_ROUTES.RESET_DEFAULTS, galleryController.resetDefaults);

  return router;
}
