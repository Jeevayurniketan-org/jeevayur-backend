import type { Request, Response } from 'express';
import { BaseController } from '../../../shared/base/controller/baseController.js';
import type { IUseCase } from '../../../shared/interfaces/use-cases/IUseCase.js';
import type { DoctorDashboardResponseDto } from '../../../application/dtos/response/doctor/dashboard/doctorDashboard.dto.js';
import { DOCTOR_MESSAGES } from '../../../shared/constants/messages.constants.js';

export class DoctorController extends BaseController {
  constructor(
    private readonly _getDashboardUseCase: IUseCase<void, DoctorDashboardResponseDto>
  ) {
    super();
  }

  getDashboard = async (_req: Request, res: Response): Promise<void> => {
    const data = await this._getDashboardUseCase.execute();
    this.sendSuccess(res, DOCTOR_MESSAGES.DASHBOARD_RETRIEVED, data);
  };
}
