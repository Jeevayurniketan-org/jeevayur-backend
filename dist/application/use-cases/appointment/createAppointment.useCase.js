import { AppointmentMapper } from '../../../infrastructure/mappers/appointment/appointment.mapper.js';
import { Logger } from '../../../shared/logging/Logger.js';
export class CreateAppointmentUseCase {
    appointmentRepository;
    emailService;
    notificationEmail;
    constructor(appointmentRepository, emailService, notificationEmail) {
        this.appointmentRepository = appointmentRepository;
        this.emailService = emailService;
        this.notificationEmail = notificationEmail;
    }
    async execute(dto) {
        const savedAppointment = await this.appointmentRepository.create({
            type: dto.type,
            name: dto.name,
            email: dto.email,
            phone: dto.phone,
            reason: dto.reason,
            format: dto.format,
            language: dto.language,
        });
        const destinationEmail = this.notificationEmail || 'fahadmbasheer@gmail.com';
        try {
            await this.emailService.sendAppointmentNotificationEmail({
                toEmail: destinationEmail,
                type: savedAppointment.type,
                name: savedAppointment.name,
                email: savedAppointment.email,
                phone: savedAppointment.phone,
                reason: savedAppointment.reason,
                format: savedAppointment.format,
                language: savedAppointment.language,
                createdAt: savedAppointment.createdAt,
            });
            Logger.info(`[CreateAppointmentUseCase] Appointment notification successfully dispatched to: ${destinationEmail}`);
        }
        catch (emailErr) {
            Logger.error(`[CreateAppointmentUseCase] Failed to send appointment email notification to ${destinationEmail}:`, emailErr);
        }
        if (savedAppointment.email) {
            try {
                await this.emailService.sendAppointmentReceivedEmail({
                    toEmail: savedAppointment.email,
                    recipientName: savedAppointment.name,
                    type: savedAppointment.type,
                    phone: savedAppointment.phone,
                    format: savedAppointment.format,
                    language: savedAppointment.language,
                    reason: savedAppointment.reason,
                });
                Logger.info(`[CreateAppointmentUseCase] Appointment acknowledgment email dispatched to customer: ${savedAppointment.email}`);
            }
            catch (custEmailErr) {
                Logger.error(`[CreateAppointmentUseCase] Failed to send appointment acknowledgment email to customer ${savedAppointment.email}:`, custEmailErr);
            }
        }
        return AppointmentMapper.toDto(savedAppointment);
    }
}
