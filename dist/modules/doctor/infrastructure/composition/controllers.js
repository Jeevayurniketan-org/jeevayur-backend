import { DoctorController } from '../../presentation/controllers/doctor.controller.js';
export function buildDoctorControllers(useCases) {
    return {
        doctorController: new DoctorController(useCases.getDashboardUseCase),
    };
}
