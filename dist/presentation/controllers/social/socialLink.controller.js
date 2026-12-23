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
import { GetSocialLinksUseCase, BulkSaveSocialLinksUseCase, CreateSocialLinkUseCase, UpdateSocialLinkUseCase, DeleteSocialLinkUseCase, } from '../../../application/use-cases/social/socialLink.useCases.js';
import { SOCIAL_LINK_MESSAGES } from '../../../shared/constants/messages.constants.js';
let SocialLinkController = class SocialLinkController extends BaseController {
    getLinksUseCase;
    bulkSaveUseCase;
    createUseCase;
    updateUseCase;
    deleteUseCase;
    constructor(getLinksUseCase, bulkSaveUseCase, createUseCase, updateUseCase, deleteUseCase) {
        super();
        this.getLinksUseCase = getLinksUseCase;
        this.bulkSaveUseCase = bulkSaveUseCase;
        this.createUseCase = createUseCase;
        this.updateUseCase = updateUseCase;
        this.deleteUseCase = deleteUseCase;
    }
    getSocialLinks = async (req, res) => {
        const showAll = req.query.all === 'true';
        const links = await this.getLinksUseCase.execute(!showAll);
        this.sendSuccess(res, SOCIAL_LINK_MESSAGES.RETRIEVED, links);
    };
    bulkSaveSocialLinks = async (req, res) => {
        const { links } = req.body;
        const updated = await this.bulkSaveUseCase.execute(links);
        this.sendSuccess(res, SOCIAL_LINK_MESSAGES.BULK_UPDATED, updated);
    };
    createSocialLink = async (req, res) => {
        const { platform, url, isVisible } = req.body;
        const created = await this.createUseCase.execute(platform, url, isVisible !== false);
        this.sendCreated(res, SOCIAL_LINK_MESSAGES.CREATED, created);
    };
    updateSocialLink = async (req, res) => {
        const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
        const { platform, url, isVisible } = req.body;
        const updated = await this.updateUseCase.execute(id, platform, url, isVisible);
        this.sendSuccess(res, SOCIAL_LINK_MESSAGES.UPDATED, updated);
    };
    deleteSocialLink = async (req, res) => {
        const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
        await this.deleteUseCase.execute(id);
        this.sendSuccess(res, SOCIAL_LINK_MESSAGES.DELETED, null);
    };
};
SocialLinkController = __decorate([
    injectable(),
    __metadata("design:paramtypes", [GetSocialLinksUseCase,
        BulkSaveSocialLinksUseCase,
        CreateSocialLinkUseCase,
        UpdateSocialLinkUseCase,
        DeleteSocialLinkUseCase])
], SocialLinkController);
export { SocialLinkController };
