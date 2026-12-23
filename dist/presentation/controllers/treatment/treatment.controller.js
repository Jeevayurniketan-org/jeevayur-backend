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
import { GetTreatmentsUseCase } from '../../../application/use-cases/treatment/getTreatments.useCase.js';
import { GetFaqsUseCase } from '../../../application/use-cases/treatment/getFaqs.useCase.js';
import { TREATMENT_MESSAGES } from '../../../shared/constants/messages.constants.js';
let TreatmentController = class TreatmentController extends BaseController {
    getTreatmentsUseCase;
    getFaqsUseCase;
    constructor(getTreatmentsUseCase, getFaqsUseCase) {
        super();
        this.getTreatmentsUseCase = getTreatmentsUseCase;
        this.getFaqsUseCase = getFaqsUseCase;
    }
    getTreatments = async (req, res) => {
        const search = typeof req.query.search === 'string' ? req.query.search.trim() : undefined;
        const result = await this.getTreatmentsUseCase.execute({ search });
        this.sendSuccess(res, TREATMENT_MESSAGES.RETRIEVED, result);
    };
    getFaqs = async (_req, res) => {
        const result = await this.getFaqsUseCase.execute();
        this.sendSuccess(res, TREATMENT_MESSAGES.FAQS_RETRIEVED, result);
    };
};
TreatmentController = __decorate([
    injectable(),
    __metadata("design:paramtypes", [GetTreatmentsUseCase,
        GetFaqsUseCase])
], TreatmentController);
export { TreatmentController };
