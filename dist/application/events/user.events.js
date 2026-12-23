export class UserLoggedInEvent {
    userId;
    email;
    role;
    occurredOn = new Date();
    eventName = 'UserLoggedIn';
    constructor(userId, email, role) {
        this.userId = userId;
        this.email = email;
        this.role = role;
    }
}
export class UserLoggedOutEvent {
    userId;
    occurredOn = new Date();
    eventName = 'UserLoggedOut';
    constructor(userId) {
        this.userId = userId;
    }
}
