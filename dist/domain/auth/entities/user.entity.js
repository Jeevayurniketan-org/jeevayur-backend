export class User {
    id;
    name;
    email;
    passwordHash;
    role;
    createdAt;
    constructor(id, name, email, passwordHash, role, createdAt) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.passwordHash = passwordHash;
        this.role = role;
        this.createdAt = createdAt;
    }
}
