export class CheckHealthUseCase {
    databaseHealthService;
    constructor(databaseHealthService) {
        this.databaseHealthService = databaseHealthService;
    }
    async execute() {
        const isConnected = this.databaseHealthService ? await this.databaseHealthService.ping() : false;
        const database = isConnected ? 'connected' : 'disconnected';
        return {
            status: database === 'connected' ? 'healthy' : 'degraded',
            timestamp: new Date().toISOString(),
            uptime: `${Math.floor(process.uptime())}s`,
            database,
        };
    }
}
