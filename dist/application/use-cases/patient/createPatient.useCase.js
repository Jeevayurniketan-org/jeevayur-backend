import { ApplicationError } from '../../../shared/errors/applicationError.js';
export class CreatePatientUseCase {
    patientRepository;
    constructor(patientRepository) {
        this.patientRepository = patientRepository;
    }
    async execute(data) {
        if (!data.name || !data.name.trim()) {
            throw new ApplicationError('VALIDATION_ERROR', 'Patient name is required', 'VALIDATION');
        }
        return this.patientRepository.create({
            name: data.name.trim(),
            email: data.email?.trim() || null,
            phone: data.phone?.trim() || null,
            gender: data.gender?.trim() || null,
            age: data.age ?? 30,
            condition: data.condition?.trim() || null,
            status: data.status || 'Uncompleted',
            lastVisit: data.lastVisit || 'Added by Doctor',
        });
    }
}
