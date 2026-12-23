import { BaseController } from '../../../../shared/base/controller/baseController.js';
export class HealthController extends BaseController {
    _checkHealthUseCase;
    constructor(_checkHealthUseCase) {
        super();
        this._checkHealthUseCase = _checkHealthUseCase;
    }
    check = async (_req, res, next) => {
        try {
            const data = await this._checkHealthUseCase.execute();
            this.sendSuccess(res, 'Health status check', data);
        }
        catch (err) {
            next(err);
        }
    };
}
