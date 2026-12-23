import { ApplicationError } from '../../../shared/errors/applicationError.js';
export class UpdatePatientStatusUseCase {
    patientRepository;
    constructor(patientRepository) {
        this.patientRepository = patientRepository;
    }
    async execute(id, rawStatus) {
        const existing = await this.patientRepository.findById(id);
        if (!existing) {
            throw new ApplicationError('NOT_FOUND', 'Patient not found', 'NOT_FOUND');
        }
        const normalized = rawStatus?.trim().toLowerCase() === 'completed' ? 'Completed' : 'Uncompleted';
        return this.patientRepository.updateStatus(id, normalized);
    }
}
