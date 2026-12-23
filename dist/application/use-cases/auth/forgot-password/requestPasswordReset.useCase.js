import crypto from 'crypto';
import { hashSha256 } from '../../../../shared/utils/crypto.js';
export class RequestPasswordResetUseCase {
    _userRepository;
    _emailService;
    _frontendUrl;
    constructor(_userRepository, _emailService, _frontendUrl) {
        this._userRepository = _userRepository;
        this._emailService = _emailService;
        this._frontendUrl = _frontendUrl;
    }
    async execute(input) {
        const email = input.email.trim().toLowerCase();
        const user = await this._userRepository.findByEmail(email);
        if (user) {
            const rawToken = crypto.randomBytes(32).toString('hex');
            const tokenHash = hashSha256(rawToken);
            const expiresAt = new Date(Date.now() + 15 * 60 * 1000);
            await this._userRepository.setPasswordResetToken(user.id, tokenHash, expiresAt);
            const resetUrl = `${this._frontendUrl}/reset-password?token=${rawToken}`;
            await this._emailService.sendPasswordResetEmail(user.email, resetUrl, user.name);
        }
        return {
            message: 'If an account exists with this email, password reset instructions have been sent.',
        };
    }
}
