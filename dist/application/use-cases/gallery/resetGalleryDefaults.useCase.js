import { GalleryMapper } from '../../../infrastructure/mappers/gallery/gallery.mapper.js';
import { INITIAL_GALLERY_ITEMS } from '../../../infrastructure/data/galleryData.js';
import { extractImageKey } from '../../utils/imageUpload.helper.js';
export class ResetGalleryDefaultsUseCase {
    galleryRepository;
    storageService;
    constructor(galleryRepository, storageService) {
        this.galleryRepository = galleryRepository;
        this.storageService = storageService;
    }
    async execute() {
        const existing = await this.galleryRepository.findAll();
        for (const item of existing) {
            const keyToDelete = extractImageKey(item.imageKey, item.imageUrl);
            if (keyToDelete) {
                await this.storageService.deleteFile(keyToDelete);
            }
        }
        const defaultEntities = INITIAL_GALLERY_ITEMS.map((item) => GalleryMapper.toDomain(item));
        const resetRecords = await this.galleryRepository.resetDefaults(defaultEntities);
        return resetRecords.map((item) => GalleryMapper.toDto(item));
    }
}
