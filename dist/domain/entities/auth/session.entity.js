export class Session {
    id;
    userId;
    tokenHash;
    ipAddress;
    city;
    country;
    device;
    lastActiveAt;
    createdAt;
    constructor(id, userId, tokenHash, ipAddress, city, country, device, lastActiveAt, createdAt) {
        this.id = id;
        this.userId = userId;
        this.tokenHash = tokenHash;
        this.ipAddress = ipAddress;
        this.city = city;
        this.country = country;
        this.device = device;
        this.lastActiveAt = lastActiveAt;
        this.createdAt = createdAt;
    }
}
