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
import { CreateAppointmentUseCase } from '../../../application/use-cases/appointment/createAppointment.useCase.js';
import { GetAppointmentsUseCase } from '../../../application/use-cases/appointment/getAppointments.useCase.js';
import { UpdateAppointmentStatusUseCase } from '../../../application/use-cases/appointment/updateAppointmentStatus.useCase.js';
import { APPOINTMENT_MESSAGES } from '../../../shared/constants/messages.constants.js';
let AppointmentController = class AppointmentController extends BaseController {
    createAppointmentUseCase;
    getAppointmentsUseCase;
    updateAppointmentStatusUseCase;
    constructor(createAppointmentUseCase, getAppointmentsUseCase, updateAppointmentStatusUseCase) {
        super();
        this.createAppointmentUseCase = createAppointmentUseCase;
        this.getAppointmentsUseCase = getAppointmentsUseCase;
        this.updateAppointmentStatusUseCase = updateAppointmentStatusUseCase;
    }
    createAppointment = async (req, res) => {
        const response = await this.createAppointmentUseCase.execute(req.body);
        this.sendCreated(res, APPOINTMENT_MESSAGES.CREATED, response);
    };
    getAppointments = async (req, res) => {
        const status = typeof req.query.status === 'string' ? req.query.status.trim() : undefined;
        const service = typeof req.query.service === 'string' ? req.query.service.trim() : undefined;
        const mode = typeof req.query.mode === 'string' ? req.query.mode.trim() : undefined;
        const search = typeof req.query.search === 'string' ? req.query.search.trim() : undefined;
        const response = await this.getAppointmentsUseCase.execute({
            status,
            type: service,
            format: mode,
            search,
        });
        this.sendSuccess(res, APPOINTMENT_MESSAGES.RETRIEVED, response);
    };
    updateStatus = async (req, res) => {
        const id = String(req.params.id);
        const { status, reason } = req.body;
        const response = await this.updateAppointmentStatusUseCase.execute(id, status, reason);
        this.sendSuccess(res, APPOINTMENT_MESSAGES.STATUS_UPDATED, response);
    };
};
AppointmentController = __decorate([
    injectable(),
    __metadata("design:paramtypes", [CreateAppointmentUseCase,
        GetAppointmentsUseCase,
        UpdateAppointmentStatusUseCase])
], AppointmentController);
export { AppointmentController };
