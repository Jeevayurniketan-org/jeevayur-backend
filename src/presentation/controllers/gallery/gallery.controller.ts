import type { Request, Response } from 'express';
import { injectable } from 'tsyringe';
import { BaseController } from '../../../shared/base/controller/baseController.js';
import { GetGalleryItemsUseCase } from '../../../application/use-cases/gallery/getGalleryItems.useCase.js';
import { CreateGalleryItemUseCase } from '../../../application/use-cases/gallery/createGalleryItem.useCase.js';
import { UpdateGalleryItemUseCase } from '../../../application/use-cases/gallery/updateGalleryItem.useCase.js';
import { DeleteGalleryItemUseCase } from '../../../application/use-cases/gallery/deleteGalleryItem.useCase.js';
import { ResetGalleryDefaultsUseCase } from '../../../application/use-cases/gallery/resetGalleryDefaults.useCase.js';
import { B2StorageService } from '../../../infrastructure/services/storage/b2Storage.service.js';
import { GALLERY_MESSAGES } from '../../../shared/constants/messages.constants.js';

@injectable()
export class GalleryController extends BaseController {
  constructor(
    private readonly getGalleryItemsUseCase: GetGalleryItemsUseCase,
    private readonly createGalleryItemUseCase: CreateGalleryItemUseCase,
    private readonly updateGalleryItemUseCase: UpdateGalleryItemUseCase,
    private readonly deleteGalleryItemUseCase: DeleteGalleryItemUseCase,
    private readonly resetGalleryDefaultsUseCase: ResetGalleryDefaultsUseCase,
    private readonly b2Storage: B2StorageService
  ) {
    super();
  }

  public getGallery = async (req: Request, res: Response): Promise<void> => {
    const rawCategory = typeof req.query.category === 'string' ? req.query.category.trim() : undefined;
    const category = rawCategory && rawCategory !== 'all' ? rawCategory : undefined;
    const search = typeof req.query.search === 'string' && req.query.search.trim() !== ''
      ? req.query.search.trim()
      : undefined;

    const result = await this.getGalleryItemsUseCase.execute(category, search);
    this.sendSuccess(res, GALLERY_MESSAGES.RETRIEVED, result);
  };

  public getImage = async (req: Request, res: Response): Promise<void> => {
    const rawKey = Array.isArray(req.params.key)
      ? req.params.key.join('/')
      : typeof req.params.key === 'string'
      ? req.params.key
      : (req.params as any)[0];
    const key = decodeURIComponent(rawKey || '');
    const { stream, contentType, contentLength } = await this.b2Storage.getFile(key);

    res.setHeader('Content-Type', contentType);
    if (contentLength) {
      res.setHeader('Content-Length', contentLength);
    }
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');

    stream.pipe(res);
  };

  public createGalleryItem = async (req: Request, res: Response): Promise<void> => {
    const item = await this.createGalleryItemUseCase.execute(req.body, req.file);
    this.sendCreated(res, GALLERY_MESSAGES.CREATED, item);
  };

  public updateGalleryItem = async (req: Request, res: Response): Promise<void> => {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    const updated = await this.updateGalleryItemUseCase.execute(id, req.body, req.file);
    this.sendSuccess(res, GALLERY_MESSAGES.UPDATED, updated);
  };

  public deleteGalleryItem = async (req: Request, res: Response): Promise<void> => {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    await this.deleteGalleryItemUseCase.execute(id);
    this.sendSuccess(res, GALLERY_MESSAGES.DELETED);
  };

  public resetDefaults = async (_req: Request, res: Response): Promise<void> => {
    const items = await this.resetGalleryDefaultsUseCase.execute();
    this.sendSuccess(res, GALLERY_MESSAGES.RESET, items);
  };
}
