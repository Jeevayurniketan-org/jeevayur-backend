export class GetSocialLinksUseCase {
    repository;
    constructor(repository) {
        this.repository = repository;
    }
    async execute(onlyVisible) {
        return this.repository.findAll(onlyVisible);
    }
}
export class BulkSaveSocialLinksUseCase {
    repository;
    constructor(repository) {
        this.repository = repository;
    }
    async execute(links) {
        return this.repository.bulkSave(links);
    }
}
export class CreateSocialLinkUseCase {
    repository;
    constructor(repository) {
        this.repository = repository;
    }
    async execute(platform, url, isVisible) {
        return this.repository.create(platform, url, isVisible);
    }
}
export class UpdateSocialLinkUseCase {
    repository;
    constructor(repository) {
        this.repository = repository;
    }
    async execute(id, platform, url, isVisible) {
        return this.repository.update(id, platform, url, isVisible);
    }
}
export class DeleteSocialLinkUseCase {
    repository;
    constructor(repository) {
        this.repository = repository;
    }
    async execute(id) {
        return this.repository.delete(id);
    }
}
