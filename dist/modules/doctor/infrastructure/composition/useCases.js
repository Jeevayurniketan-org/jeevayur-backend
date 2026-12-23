import { GetDoctorDashboardUseCase } from '../../application/use-cases/dashboard/getDoctorDashboard.useCase.js';
export function buildDoctorUseCases() {
    return {
        getDashboardUseCase: new GetDoctorDashboardUseCase(),
    };
}
