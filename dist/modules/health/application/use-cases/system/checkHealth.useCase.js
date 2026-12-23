import { db } from '../../../../../shared/database/client.js';
export class CheckHealthUseCase {
    async execute() {
        let database = 'disconnected';
        try {
            await db.$queryRaw `SELECT 1`;
            database = 'connected';
        }
        catch {
            database = 'disconnected';
        }
        return {
            status: database === 'connected' ? 'healthy' : 'degraded',
            timestamp: new Date().toISOString(),
            uptime: `${Math.floor(process.uptime())}s`,
            database,
        };
    }
}
