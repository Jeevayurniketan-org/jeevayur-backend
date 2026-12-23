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
import { GetPatientsUseCase } from '../../../application/use-cases/patient/getPatients.useCase.js';
import { CreatePatientUseCase } from '../../../application/use-cases/patient/createPatient.useCase.js';
import { UpdatePatientStatusUseCase } from '../../../application/use-cases/patient/updatePatientStatus.useCase.js';
import { PATIENT_MESSAGES } from '../../../shared/constants/messages.constants.js';
let PatientController = class PatientController extends BaseController {
    getPatientsUseCase;
    createPatientUseCase;
    updatePatientStatusUseCase;
    constructor(getPatientsUseCase, createPatientUseCase, updatePatientStatusUseCase) {
        super();
        this.getPatientsUseCase = getPatientsUseCase;
        this.createPatientUseCase = createPatientUseCase;
        this.updatePatientStatusUseCase = updatePatientStatusUseCase;
    }
    getPatients = async (req, res) => {
        const page = req.query.page ? Math.max(1, parseInt(String(req.query.page), 10)) : 1;
        const limit = req.query.limit ? Math.min(Math.max(1, parseInt(String(req.query.limit), 10)), 200) : 50;
        const offset = (page - 1) * limit;
        const query = {
            search: typeof req.query.search === 'string' ? req.query.search : undefined,
            status: typeof req.query.status === 'string' ? req.query.status : undefined,
            gender: typeof req.query.gender === 'string' ? req.query.gender : undefined,
            source: typeof req.query.source === 'string' ? req.query.source : undefined,
            limit,
            page,
            offset,
        };
        const response = await this.getPatientsUseCase.execute(query);
        this.sendSuccess(res, PATIENT_MESSAGES.RETRIEVED, response);
    };
    createPatient = async (req, res) => {
        const created = await this.createPatientUseCase.execute(req.body);
        this.sendCreated(res, PATIENT_MESSAGES.CREATED, { patient: created });
    };
    updatePatientStatus = async (req, res) => {
        const id = String(req.params.id);
        const { status } = req.body;
        const updated = await this.updatePatientStatusUseCase.execute(id, status);
        this.sendSuccess(res, PATIENT_MESSAGES.STATUS_UPDATED, { patient: updated });
    };
};
PatientController = __decorate([
    injectable(),
    __metadata("design:paramtypes", [GetPatientsUseCase,
        CreatePatientUseCase,
        UpdatePatientStatusUseCase])
], PatientController);
export { PatientController };
