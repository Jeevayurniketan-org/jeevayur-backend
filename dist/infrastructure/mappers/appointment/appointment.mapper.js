import { Appointment, } from '../../../domain/entities/appointment/appointment.entity.js';
export class AppointmentMapper {
    static toDomain(record) {
        return new Appointment(record.id, record.type, record.name, record.email, record.phone, record.reason, record.format, record.language, record.status, record.createdAt, record.updatedAt);
    }
    static toDto(appointment) {
        return {
            id: appointment.id,
            type: appointment.type,
            name: appointment.name,
            email: appointment.email,
            phone: appointment.phone,
            reason: appointment.reason,
            format: appointment.format,
            language: appointment.language,
            status: appointment.status,
            createdAt: appointment.createdAt.toISOString(),
        };
    }
    static toPersistence(appointment) {
        return {
            type: appointment.type,
            name: appointment.name,
            email: appointment.email,
            phone: appointment.phone,
            reason: appointment.reason,
            format: appointment.format,
            language: appointment.language,
            status: appointment.status,
        };
    }
}
