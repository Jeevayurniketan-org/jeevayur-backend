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
    this.sendSuccess(res, 'Social links retrieved successfully.', links);
  };

  public bulkSaveSocialLinks = async (req: Request, res: Response): Promise<void> => {
    const { links } = req.body;
    const updated = await this.bulkSaveUseCase.execute(links);
    this.sendSuccess(res, 'Social links updated successfully.', updated);
  };

  public createSocialLink = async (req: Request, res: Response): Promise<void> => {
    const { platform, url, isVisible } = req.body;
    const created = await this.createUseCase.execute(platform, url, isVisible !== false);
    this.sendCreated(res, 'Social link created successfully.', created);
  };

  public updateSocialLink = async (req: Request, res: Response): Promise<void> => {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    const { platform, url, isVisible } = req.body;
    const updated = await this.updateUseCase.execute(id, platform, url, isVisible);
    this.sendSuccess(res, 'Social link updated successfully.', updated);
  };

  public deleteSocialLink = async (req: Request, res: Response): Promise<void> => {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    await this.deleteUseCase.execute(id);
    this.sendSuccess(res, 'Social link removed successfully.', null);
  };
}
