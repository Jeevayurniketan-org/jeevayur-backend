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
import { GetYogaSessionsUseCase } from '../../../application/use-cases/yoga/getYogaSessions.useCase.js';
import { GetYogaSessionByIdUseCase } from '../../../application/use-cases/yoga/getYogaSessionById.useCase.js';
import { CreateYogaSessionUseCase } from '../../../application/use-cases/yoga/createYogaSession.useCase.js';
import { UpdateYogaSessionUseCase } from '../../../application/use-cases/yoga/updateYogaSession.useCase.js';
import { DeleteYogaSessionUseCase } from '../../../application/use-cases/yoga/deleteYogaSession.useCase.js';
import { YOGA_MESSAGES } from '../../../shared/constants/messages.constants.js';
let YogaController = class YogaController extends BaseController {
    getYogaSessionsUseCase;
    getYogaSessionByIdUseCase;
    createYogaSessionUseCase;
    updateYogaSessionUseCase;
    deleteYogaSessionUseCase;
    constructor(getYogaSessionsUseCase, getYogaSessionByIdUseCase, createYogaSessionUseCase, updateYogaSessionUseCase, deleteYogaSessionUseCase) {
        super();
        this.getYogaSessionsUseCase = getYogaSessionsUseCase;
        this.getYogaSessionByIdUseCase = getYogaSessionByIdUseCase;
        this.createYogaSessionUseCase = createYogaSessionUseCase;
        this.updateYogaSessionUseCase = updateYogaSessionUseCase;
        this.deleteYogaSessionUseCase = deleteYogaSessionUseCase;
    }
    getYogaSessions = async (req, res) => {
        const day = typeof req.query.day === 'string' ? req.query.day.trim() : undefined;
        const format = typeof req.query.format === 'string' ? req.query.format.trim() : undefined;
        const level = typeof req.query.level === 'string' ? req.query.level.trim() : undefined;
        const search = typeof req.query.search === 'string' ? req.query.search.trim() : undefined;
        const sessions = await this.getYogaSessionsUseCase.execute({ day, format, level, search });
        this.sendSuccess(res, YOGA_MESSAGES.RETRIEVED, sessions);
    };
    getYogaSessionById = async (req, res) => {
        const id = req.params.id;
        const session = await this.getYogaSessionByIdUseCase.execute(id);
        if (!session) {
            this.sendBadRequest(res, `Yoga session with ID ${id} not found.`);
            return;
        }
        this.sendSuccess(res, YOGA_MESSAGES.SINGLE_RETRIEVED, session);
    };
    createYogaSession = async (req, res) => {
        const created = await this.createYogaSessionUseCase.execute(req.body);
        this.sendCreated(res, YOGA_MESSAGES.CREATED, created);
    };
    updateYogaSession = async (req, res) => {
        const id = req.params.id;
        const updated = await this.updateYogaSessionUseCase.execute(id, req.body);
        this.sendSuccess(res, YOGA_MESSAGES.UPDATED, updated);
    };
    deleteYogaSession = async (req, res) => {
        const id = req.params.id;
        await this.deleteYogaSessionUseCase.execute(id);
        this.sendSuccess(res, YOGA_MESSAGES.DELETED, { id });
    };
};
YogaController = __decorate([
    injectable(),
    __metadata("design:paramtypes", [GetYogaSessionsUseCase,
        GetYogaSessionByIdUseCase,
        CreateYogaSessionUseCase,
        UpdateYogaSessionUseCase,
        DeleteYogaSessionUseCase])
], YogaController);
export { YogaController };
