import { ApplicationError } from '../../../shared/errors/applicationError.js';
import { extractImageKey } from '../../utils/imageUpload.helper.js';
export class DeleteGalleryItemUseCase {
    galleryRepository;
    storageService;
    constructor(galleryRepository, storageService) {
        this.galleryRepository = galleryRepository;
        this.storageService = storageService;
    }
    async execute(id) {
        const existing = await this.galleryRepository.findById(id);
        if (!existing) {
            throw new ApplicationError('NOT_FOUND', 'Gallery item not found', 'NOT_FOUND');
        }
        const keyToDelete = extractImageKey(existing.imageKey, existing.imageUrl);
        if (keyToDelete) {
            await this.storageService.deleteFile(keyToDelete);
        }
        await this.galleryRepository.delete(id);
    }
}
