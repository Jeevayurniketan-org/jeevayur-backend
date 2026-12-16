import type { Request, Response } from 'express';
import { injectable } from 'tsyringe';
import { BaseController } from '../../../shared/base/controller/baseController.js';
import { GetTreatmentsUseCase } from '../../../application/use-cases/treatment/getTreatments.useCase.js';
import { GetFaqsUseCase } from '../../../application/use-cases/treatment/getFaqs.useCase.js';

@injectable()
export class TreatmentController extends BaseController {
  constructor(
    private readonly getTreatmentsUseCase: GetTreatmentsUseCase,
    private readonly getFaqsUseCase: GetFaqsUseCase
  ) {
    super();
  }

  public getTreatments = async (req: Request, res: Response): Promise<void> => {
    const search = typeof req.query.search === 'string' ? req.query.search.trim() : undefined;
    const result = await this.getTreatmentsUseCase.execute({ search });
    this.sendSuccess(res, 'Treatments retrieved successfully', result);
  };

  public getFaqs = async (_req: Request, res: Response): Promise<void> => {
    const result = await this.getFaqsUseCase.execute();
    this.sendSuccess(res, 'FAQs retrieved successfully', result);
  };
}
