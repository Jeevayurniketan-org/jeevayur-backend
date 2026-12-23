import { DoctorDashboard } from '../../../../domain/doctor/entities/doctorDashboard.entity.js';
export class GetDoctorDashboardUseCase {
    async execute() {
        const dashboard = new DoctorDashboard({
            activePatients: 24,
            todayConsultations: 6,
            completedTherapies: 142,
            pendingReviews: 3,
        });
        return {
            stats: dashboard.stats,
        };
    }
}
