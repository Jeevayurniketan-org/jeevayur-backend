import { db } from '../../../shared/database/client.js';
export class PrismaHealthService {
    async ping() {
        try {
            await db.$queryRaw `SELECT 1`;
            return true;
        }
        catch {
            return false;
        }
    }
}
