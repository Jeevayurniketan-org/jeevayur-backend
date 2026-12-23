export class Appointment {
    id;
    type;
    name;
    email;
    phone;
    reason;
    format;
    language;
    status;
    createdAt;
    updatedAt;
    constructor(id, type, name, email, phone, reason, format, language, status = 'PENDING', createdAt = new Date(), updatedAt = new Date()) {
        this.id = id;
        this.type = type;
        this.name = name;
        this.email = email;
        this.phone = phone;
        this.reason = reason;
        this.format = format;
        this.language = language;
        this.status = status;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }
}
