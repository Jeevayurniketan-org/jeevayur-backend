export class User {
    id;
    name;
    email;
    passwordHash;
    role;
    createdAt;
    passwordResetToken;
    passwordResetExpiresAt;
    phone;
    constructor(id, name, email, passwordHash, role, createdAt, passwordResetToken, passwordResetExpiresAt, phone) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.passwordHash = passwordHash;
        this.role = role;
        this.createdAt = createdAt;
        this.passwordResetToken = passwordResetToken;
        this.passwordResetExpiresAt = passwordResetExpiresAt;
        this.phone = phone;
    }
}
