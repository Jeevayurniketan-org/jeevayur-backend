import { GalleryMapper } from '../../../infrastructure/mappers/gallery/gallery.mapper.js';
export class GetGalleryItemsUseCase {
    galleryRepository;
    constructor(galleryRepository) {
        this.galleryRepository = galleryRepository;
    }
    async execute(category, search) {
        const [records, counts] = await Promise.all([
            this.galleryRepository.findAll(category, search),
            this.galleryRepository.getCounts(),
        ]);
        return {
            items: records.map((item) => GalleryMapper.toDto(item)),
            counts,
        };
    }
}
