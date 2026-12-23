import { BaseController } from '../../shared/controllers/base.controller.js';
import prisma from '../../infrastructure/database/prisma.js';
export class HealthController extends BaseController {
    check = async (_req, res) => {
        let dbStatus = 'disconnected';
        try {
            await prisma.$queryRaw `SELECT 1`;
            dbStatus = 'connected';
        }
        catch {
            dbStatus = 'disconnected';
        }
        this.sendOk(res, {
            status: 'healthy',
            timestamp: new Date().toISOString(),
            uptime: `${Math.floor(process.uptime())}s`,
            database: dbStatus,
        });
    };
}
