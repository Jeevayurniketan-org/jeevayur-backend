export class Patient {
    id;
    name;
    email;
    phone;
    gender;
    age;
    condition;
    status;
    lastVisit;
    createdAt;
    updatedAt;
    constructor(id, name, email, phone, gender, age, condition, status, lastVisit, createdAt, updatedAt) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.phone = phone;
        this.gender = gender;
        this.age = age;
        this.condition = condition;
        this.status = status;
        this.lastVisit = lastVisit;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }
}
