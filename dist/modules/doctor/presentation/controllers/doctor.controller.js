import { BaseController } from '../../../../shared/base/controller/baseController.js';
export class DoctorController extends BaseController {
    _getDashboardUseCase;
    constructor(_getDashboardUseCase) {
        super();
        this._getDashboardUseCase = _getDashboardUseCase;
    }
    getDashboard = async (_req, res, next) => {
        try {
            const data = await this._getDashboardUseCase.execute();
            this.sendSuccess(res, 'Doctor dashboard data retrieved successfully', data);
        }
        catch (err) {
            next(err);
        }
    };
}
