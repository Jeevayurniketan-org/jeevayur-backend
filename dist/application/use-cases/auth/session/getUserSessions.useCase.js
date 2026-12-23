import { hashSha256 } from '../../../../shared/utils/crypto.js';
export class GetUserSessionsUseCase {
    sessionRepository;
    constructor(sessionRepository) {
        this.sessionRepository = sessionRepository;
    }
    async execute(input) {
        const currentTokenHash = input.refreshToken ? hashSha256(input.refreshToken) : null;
        const allSessions = await this.sessionRepository.findByUserId(input.userId);
        const seenDevices = new Set();
        const deduplicated = [];
        for (const s of allSessions) {
            const isCurrent = currentTokenHash
                ? s.tokenHash === currentTokenHash
                : s.device === input.currentDevice;
            if (isCurrent) {
                deduplicated.push(s);
                seenDevices.add(s.device || 'Unknown Device');
            }
        }
        for (const s of allSessions) {
            const isCurrent = currentTokenHash
                ? s.tokenHash === currentTokenHash
                : s.device === input.currentDevice;
            if (isCurrent)
                continue;
            const deviceKey = s.device || 'Unknown Device';
            if (seenDevices.has(deviceKey)) {
                await this.sessionRepository.deleteById(s.id);
            }
            else {
                seenDevices.add(deviceKey);
                deduplicated.push(s);
            }
        }
        const mappedSessions = deduplicated.map((s) => {
            const isCurrent = currentTokenHash
                ? s.tokenHash === currentTokenHash
                : s.device === input.currentDevice;
            return {
                id: s.id,
                ipAddress: s.ipAddress,
                device: s.device,
                city: s.city,
                country: s.country,
                lastActiveAt: s.lastActiveAt,
                createdAt: s.createdAt,
                isCurrent: Boolean(isCurrent),
            };
        });
        mappedSessions.sort((a, b) => {
            if (a.isCurrent)
                return -1;
            if (b.isCurrent)
                return 1;
            return new Date(b.lastActiveAt).getTime() - new Date(a.lastActiveAt).getTime();
        });
        return {
            sessions: mappedSessions,
        };
    }
}
