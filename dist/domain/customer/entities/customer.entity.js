export class Customer {
    id;
    name;
    email;
    createdAt;
    phone;
    constructor(id, name, email, createdAt, phone) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.createdAt = createdAt;
        this.phone = phone;
    }
}
