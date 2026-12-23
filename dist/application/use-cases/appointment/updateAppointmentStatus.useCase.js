import { AppointmentMapper } from '../../../infrastructure/mappers/appointment/appointment.mapper.js';
import { ApplicationError } from '../../../shared/errors/applicationError.js';
import { Logger } from '../../../shared/logging/Logger.js';
export class UpdateAppointmentStatusUseCase {
    appointmentRepository;
    patientRepository;
    emailService;
    constructor(appointmentRepository, patientRepository, emailService) {
        this.appointmentRepository = appointmentRepository;
        this.patientRepository = patientRepository;
        this.emailService = emailService;
    }
    async execute(id, rawStatus, reason) {
        const existing = await this.appointmentRepository.findById(id);
        if (!existing) {
            throw new ApplicationError('NOT_FOUND', 'Appointment not found', 'NOT_FOUND');
        }
        const upper = rawStatus.toUpperCase();
        const status = upper === 'ACCEPTED' ? 'CONFIRMED' : upper === 'REJECTED' ? 'CANCELLED' : upper;
        const updated = await this.appointmentRepository.updateStatus(id, status);
        if (status === 'CONFIRMED') {
            try {
                await this.patientRepository.create({
                    name: updated.name,
                    email: updated.email,
                    phone: updated.phone,
                    condition: `${updated.type} (${updated.format}): ${updated.reason}`,
                    status: 'Consultation',
                    lastVisit: 'Website Booking',
                });
            }
            catch (patientError) {
                Logger.error('[UpdateAppointmentStatusUseCase] Failed to save patient record:', patientError);
            }
            try {
                await this.emailService.sendAppointmentAcceptedEmail({
                    toEmail: updated.email,
                    recipientName: updated.name,
                    type: updated.type,
                    format: updated.format,
                    language: updated.language,
                    reason: updated.reason,
                });
            }
            catch (emailError) {
                Logger.error('[UpdateAppointmentStatusUseCase] Failed to send accepted email:', emailError);
            }
        }
        else if (status === 'CANCELLED') {
            try {
                await this.emailService.sendAppointmentRejectedEmail({
                    toEmail: updated.email,
                    recipientName: updated.name,
                    type: updated.type,
                    reason,
                });
            }
            catch (emailError) {
                Logger.error('[UpdateAppointmentStatusUseCase] Failed to send rejected email:', emailError);
            }
        }
        return AppointmentMapper.toDto(updated);
    }
}
