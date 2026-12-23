import { hashSha256 } from '../../../../shared/utils/crypto.js';
export class LogoutUseCase {
    sessionRepository;
    constructor(sessionRepository) {
        this.sessionRepository = sessionRepository;
    }
    async execute(input) {
        if (input.refreshToken && this.sessionRepository) {
            const tokenHash = hashSha256(input.refreshToken);
            await this.sessionRepository.deleteByTokenHash(tokenHash);
        }
    }
}
