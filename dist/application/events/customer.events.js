export class CustomerCreatedEvent {
    customerId;
    email;
    name;
    occurredOn = new Date();
    eventName = 'CustomerCreated';
    constructor(customerId, email, name) {
        this.customerId = customerId;
        this.email = email;
        this.name = name;
    }
}
