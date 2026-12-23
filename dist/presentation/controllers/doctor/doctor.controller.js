import { BaseController } from '../../../shared/base/controller/baseController.js';
import { DOCTOR_MESSAGES } from '../../../shared/constants/messages.constants.js';
export class DoctorController extends BaseController {
    _getDashboardUseCase;
    constructor(_getDashboardUseCase) {
        super();
        this._getDashboardUseCase = _getDashboardUseCase;
    }
    getDashboard = async (_req, res) => {
        const data = await this._getDashboardUseCase.execute();
        this.sendSuccess(res, DOCTOR_MESSAGES.DASHBOARD_RETRIEVED, data);
    };
}
