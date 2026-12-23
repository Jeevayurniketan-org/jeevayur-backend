export class DoctorDashboard {
    stats;
    retrievedAt;
    constructor(stats, retrievedAt = new Date()) {
        this.stats = stats;
        this.retrievedAt = retrievedAt;
    }
}
