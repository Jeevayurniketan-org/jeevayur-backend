import { PatientMapper } from '../../../infrastructure/mappers/patient/patient.mapper.js';
export class GetPatientsUseCase {
    patientRepository;
    constructor(patientRepository) {
        this.patientRepository = patientRepository;
    }
    async execute(query) {
        const criteria = {
            search: query?.search,
            status: query?.status,
            gender: query?.gender,
            source: query?.source,
            limit: query?.limit,
            offset: query?.offset,
        };
        const result = await this.patientRepository.findFiltered(criteria);
        return {
            patients: result.patients.map((p) => PatientMapper.toDto(p)),
            total: result.total,
            counts: result.counts,
            page: query?.page || 1,
            limit: criteria.limit || 50,
        };
    }
}
