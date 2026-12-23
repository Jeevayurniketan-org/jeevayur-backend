import { AppointmentMapper } from '../../../infrastructure/mappers/appointment/appointment.mapper.js';
export class GetAppointmentsUseCase {
    appointmentRepository;
    constructor(appointmentRepository) {
        this.appointmentRepository = appointmentRepository;
    }
    async execute(criteria) {
        const [appointments, counts] = await Promise.all([
            this.appointmentRepository.findFiltered(criteria),
            this.appointmentRepository.getCounts(),
        ]);
        return {
            appointments: appointments.map((appointment) => AppointmentMapper.toDto(appointment)),
            total: appointments.length,
            counts,
        };
    }
}
