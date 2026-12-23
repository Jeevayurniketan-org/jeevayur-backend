import { ApplicationError } from '../../../../shared/errors/applicationError.js';
export class RevokeSessionUseCase {
    sessionRepository;
    constructor(sessionRepository) {
        this.sessionRepository = sessionRepository;
    }
    async execute(input) {
        if (!input.sessionId || typeof input.sessionId !== 'string') {
            throw new ApplicationError('VALIDATION_ERROR', 'Session ID is required', 'VALIDATION');
        }
        const session = await this.sessionRepository.findById(input.sessionId);
        if (session && session.userId === input.userId) {
            await this.sessionRepository.deleteById(input.sessionId);
        }
    }
}
