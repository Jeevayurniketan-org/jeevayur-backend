import type { Request, Response } from 'express';
import { injectable } from 'tsyringe';
import { BaseController } from '../../../shared/base/controller/baseController.js';
import {
  GetSocialLinksUseCase,
  BulkSaveSocialLinksUseCase,
  CreateSocialLinkUseCase,
  UpdateSocialLinkUseCase,
  DeleteSocialLinkUseCase,
} from '../../../application/use-cases/social/socialLink.useCases.js';
import { SOCIAL_LINK_MESSAGES } from '../../../shared/constants/messages.constants.js';

@injectable()
export class SocialLinkController extends BaseController {
  constructor(
    private readonly getLinksUseCase: GetSocialLinksUseCase,
    private readonly bulkSaveUseCase: BulkSaveSocialLinksUseCase,
    private readonly createUseCase: CreateSocialLinkUseCase,
    private readonly updateUseCase: UpdateSocialLinkUseCase,
    private readonly deleteUseCase: DeleteSocialLinkUseCase
  ) {
    super();
  }

  public getSocialLinks = async (req: Request, res: Response): Promise<void> => {
    const showAll = req.query.all === 'true';
    const links = await this.getLinksUseCase.execute(!showAll);
    this.sendSuccess(res, SOCIAL_LINK_MESSAGES.RETRIEVED, links);
  };

  public bulkSaveSocialLinks = async (req: Request, res: Response): Promise<void> => {
    const { links } = req.body;
    const updated = await this.bulkSaveUseCase.execute(links);
    this.sendSuccess(res, SOCIAL_LINK_MESSAGES.BULK_UPDATED, updated);
  };

  public createSocialLink = async (req: Request, res: Response): Promise<void> => {
    const { platform, url, isVisible } = req.body;
    const created = await this.createUseCase.execute(platform, url, isVisible !== false);
    this.sendCreated(res, SOCIAL_LINK_MESSAGES.CREATED, created);
  };

  public updateSocialLink = async (req: Request, res: Response): Promise<void> => {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    const { platform, url, isVisible } = req.body;
    const updated = await this.updateUseCase.execute(id, platform, url, isVisible);
    this.sendSuccess(res, SOCIAL_LINK_MESSAGES.UPDATED, updated);
  };

  public deleteSocialLink = async (req: Request, res: Response): Promise<void> => {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    await this.deleteUseCase.execute(id);
    this.sendSuccess(res, SOCIAL_LINK_MESSAGES.DELETED, null);
  };
}
