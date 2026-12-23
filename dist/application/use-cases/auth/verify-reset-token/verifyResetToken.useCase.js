import { hashSha256 } from '../../../../shared/utils/crypto.js';
export class VerifyResetTokenUseCase {
    _userRepository;
    constructor(_userRepository) {
        this._userRepository = _userRepository;
    }
    async execute(input) {
        const rawToken = (input.token || '').trim();
        if (!rawToken) {
            return {
                valid: false,
                message: 'Password reset token is required. Please use the exact link sent to your email.',
            };
        }
        const tokenHash = hashSha256(rawToken);
        const user = await this._userRepository.findByPasswordResetToken(tokenHash);
        if (!user ||
            !user.passwordResetExpiresAt ||
            new Date(user.passwordResetExpiresAt).getTime() < Date.now()) {
            return {
                valid: false,
                message: 'This password reset link has expired or has already been used. Please request a new one.',
            };
        }
        let maskedEmail;
        if (user.email) {
            const [local, domain] = user.email.split('@');
            if (domain) {
                const visible = local.length <= 2 ? local[0] : `${local[0]}***${local[local.length - 1]}`;
                maskedEmail = `${visible}@${domain}`;
            }
        }
        return {
            valid: true,
            email: maskedEmail,
            message: 'Reset link is valid and active.',
        };
    }
}
