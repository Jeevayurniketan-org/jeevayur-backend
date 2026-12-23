var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { injectable } from 'tsyringe';
import { BaseController } from '../../../shared/base/controller/baseController.js';
import { GetGalleryItemsUseCase } from '../../../application/use-cases/gallery/getGalleryItems.useCase.js';
import { CreateGalleryItemUseCase } from '../../../application/use-cases/gallery/createGalleryItem.useCase.js';
import { UpdateGalleryItemUseCase } from '../../../application/use-cases/gallery/updateGalleryItem.useCase.js';
import { DeleteGalleryItemUseCase } from '../../../application/use-cases/gallery/deleteGalleryItem.useCase.js';
import { ResetGalleryDefaultsUseCase } from '../../../application/use-cases/gallery/resetGalleryDefaults.useCase.js';
import { B2StorageService } from '../../../infrastructure/services/storage/b2Storage.service.js';
import { GALLERY_MESSAGES } from '../../../shared/constants/messages.constants.js';
let GalleryController = class GalleryController extends BaseController {
    getGalleryItemsUseCase;
    createGalleryItemUseCase;
    updateGalleryItemUseCase;
    deleteGalleryItemUseCase;
    resetGalleryDefaultsUseCase;
    b2Storage;
    constructor(getGalleryItemsUseCase, createGalleryItemUseCase, updateGalleryItemUseCase, deleteGalleryItemUseCase, resetGalleryDefaultsUseCase, b2Storage) {
        super();
        this.getGalleryItemsUseCase = getGalleryItemsUseCase;
        this.createGalleryItemUseCase = createGalleryItemUseCase;
        this.updateGalleryItemUseCase = updateGalleryItemUseCase;
        this.deleteGalleryItemUseCase = deleteGalleryItemUseCase;
        this.resetGalleryDefaultsUseCase = resetGalleryDefaultsUseCase;
        this.b2Storage = b2Storage;
    }
    getGallery = async (req, res) => {
        const rawCategory = typeof req.query.category === 'string' ? req.query.category.trim() : undefined;
        const category = rawCategory && rawCategory !== 'all' ? rawCategory : undefined;
        const search = typeof req.query.search === 'string' && req.query.search.trim() !== ''
            ? req.query.search.trim()
            : undefined;
        const result = await this.getGalleryItemsUseCase.execute(category, search);
        this.sendSuccess(res, GALLERY_MESSAGES.RETRIEVED, result);
    };
    getImage = async (req, res) => {
        const rawKey = Array.isArray(req.params.key)
            ? req.params.key.join('/')
            : typeof req.params.key === 'string'
                ? req.params.key
                : req.params[0];
        const key = decodeURIComponent(rawKey || '');
        const { stream, contentType, contentLength } = await this.b2Storage.getFile(key);
        res.setHeader('Content-Type', contentType);
        if (contentLength) {
            res.setHeader('Content-Length', contentLength);
        }
        res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
        stream.pipe(res);
    };
    createGalleryItem = async (req, res) => {
        const item = await this.createGalleryItemUseCase.execute(req.body, req.file);
        this.sendCreated(res, GALLERY_MESSAGES.CREATED, item);
    };
    updateGalleryItem = async (req, res) => {
        const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
        const updated = await this.updateGalleryItemUseCase.execute(id, req.body, req.file);
        this.sendSuccess(res, GALLERY_MESSAGES.UPDATED, updated);
    };
    deleteGalleryItem = async (req, res) => {
        const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
        await this.deleteGalleryItemUseCase.execute(id);
        this.sendSuccess(res, GALLERY_MESSAGES.DELETED);
    };
    resetDefaults = async (_req, res) => {
        const items = await this.resetGalleryDefaultsUseCase.execute();
        this.sendSuccess(res, GALLERY_MESSAGES.RESET, items);
    };
};
GalleryController = __decorate([
    injectable(),
    __metadata("design:paramtypes", [GetGalleryItemsUseCase,
        CreateGalleryItemUseCase,
        UpdateGalleryItemUseCase,
        DeleteGalleryItemUseCase,
        ResetGalleryDefaultsUseCase,
        B2StorageService])
], GalleryController);
export { GalleryController };
