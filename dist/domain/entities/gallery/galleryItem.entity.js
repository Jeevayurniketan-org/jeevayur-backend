export class GalleryItem {
    id;
    title;
    category;
    imageUrl;
    imageKey;
    description;
    author;
    aspectRatio;
    createdAt;
    updatedAt;
    constructor(id, title, category, imageUrl, imageKey = null, description = null, author = 'Doctor / Wellness Admin', aspectRatio = 'landscape', createdAt = new Date(), updatedAt = new Date()) {
        this.id = id;
        this.title = title;
        this.category = category;
        this.imageUrl = imageUrl;
        this.imageKey = imageKey;
        this.description = description;
        this.author = author;
        this.aspectRatio = aspectRatio;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }
}
