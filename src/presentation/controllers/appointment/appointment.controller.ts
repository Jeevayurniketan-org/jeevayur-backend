import type { Request, Response } from 'express';
import { injectable } from 'tsyringe';
import { BaseController } from '../../../shared/base/controller/baseController.js';
import { CreateAppointmentUseCase } from '../../../application/use-cases/appointment/createAppointment.useCase.js';
import { GetAppointmentsUseCase } from '../../../application/use-cases/appointment/getAppointments.useCase.js';
import { UpdateAppointmentStatusUseCase } from '../../../application/use-cases/appointment/updateAppointmentStatus.useCase.js';
import { APPOINTMENT_MESSAGES } from '../../../shared/constants/messages.constants.js';

@injectable()
export class AppointmentController extends BaseController {
  constructor(
    private readonly createAppointmentUseCase: CreateAppointmentUseCase,
    private readonly getAppointmentsUseCase?: GetAppointmentsUseCase,
    private readonly updateAppointmentStatusUseCase?: UpdateAppointmentStatusUseCase
  ) {
    super();
  }

  public createAppointment = async (req: Request, res: Response): Promise<void> => {
    const response = await this.createAppointmentUseCase.execute(req.body);
    this.sendCreated(res, APPOINTMENT_MESSAGES.CREATED, response);
  };

  public getAppointments = async (req: Request, res: Response): Promise<void> => {
    const status = typeof req.query.status === 'string' ? req.query.status.trim() : undefined;
    const service = typeof req.query.service === 'string' ? req.query.service.trim() : undefined;
    const mode = typeof req.query.mode === 'string' ? req.query.mode.trim() : undefined;
    const search = typeof req.query.search === 'string' ? req.query.search.trim() : undefined;

    const response = await this.getAppointmentsUseCase!.execute({
      status,
      type: service,
      format: mode,
      search,
    });
    this.sendSuccess(res, APPOINTMENT_MESSAGES.RETRIEVED, response);
  };

  public updateStatus = async (req: Request, res: Response): Promise<void> => {
    const id = String(req.params.id);
    const { status, reason } = req.body;
    const response = await this.updateAppointmentStatusUseCase!.execute(id, status, reason);
    this.sendSuccess(res, APPOINTMENT_MESSAGES.STATUS_UPDATED, response);
  };
}
