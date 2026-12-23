import type { Patient as PrismaPatient } from '@prisma/client';
import { Patient } from '../../../domain/entities/patient/patient.entity.js';
import type { PatientResponseDto } from '../../../application/dtos/response/patient/patient.dto.js';
import type { CreatePatientData } from '../../../domain/repositories/patient/patient.repository.js';

export class PatientMapper {
  static toDomain(record: PrismaPatient): Patient {
    return new Patient(
      record.id,
      record.name,
      record.email,
      record.phone,
      record.gender,
      record.age,
      record.condition,
      record.status,
      record.lastVisit,
      record.createdAt,
      record.updatedAt
    );
  }

  static toDto(patient: Patient): PatientResponseDto {
    const isDoctorAdded = Boolean(patient.lastVisit?.toLowerCase().includes('doctor'));
    const isWebsite =
      !isDoctorAdded &&
      (Boolean(patient.lastVisit && /website|request/i.test(patient.lastVisit)) ||
        Boolean(patient.condition && /\((offline|online|in-person|in-clinic|virtual)\)/i.test(patient.condition)) ||
        patient.id.length > 10);

    const normalizedStatus =
      patient.status?.toLowerCase() === 'completed' || patient.status?.toLowerCase() === 'recovered'
        ? 'Completed'
        : 'Uncompleted';

    return {
      id: patient.id,
      name: patient.name,
      email: patient.email,
      phone: patient.phone,
      gender: patient.gender,
      age: patient.age,
      condition: patient.condition,
      status: normalizedStatus,
      lastVisit: patient.lastVisit,
      source: isWebsite ? 'website' : 'doctor',
      createdAt: patient.createdAt.toISOString(),
    };
  }

  static toPersistence(data: CreatePatientData) {
    return {
      name: data.name,
      email: data.email ?? null,
      phone: data.phone ?? null,
      gender: data.gender ?? null,
      age: data.age ?? null,
      condition: data.condition ?? null,
      status: data.status ?? 'Consultation',
      lastVisit: data.lastVisit ?? 'Today (New Request)',
    };
  }
}

