import { BaseController } from '../../../shared/base/controller/baseController.js';
import { HEALTH_MESSAGES } from '../../../shared/constants/messages.constants.js';
export class HealthController extends BaseController {
    _checkHealthUseCase;
    constructor(_checkHealthUseCase) {
        super();
        this._checkHealthUseCase = _checkHealthUseCase;
    }
    check = async (_req, res) => {
        const data = await this._checkHealthUseCase.execute();
        this.sendSuccess(res, HEALTH_MESSAGES.CHECK, data);
    };
}
