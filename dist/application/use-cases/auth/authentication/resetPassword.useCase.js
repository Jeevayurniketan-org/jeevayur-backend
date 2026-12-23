import crypto from 'crypto';
import { ApplicationError } from '../../../../shared/errors/applicationError.js';
export class ResetPasswordUseCase {
    _userRepository;
    _passwordHasher;
    constructor(_userRepository, _passwordHasher) {
        this._userRepository = _userRepository;
        this._passwordHasher = _passwordHasher;
    }
    async execute(input) {
        const rawToken = input.token.trim();
        if (!rawToken) {
            throw new ApplicationError('INVALID_TOKEN', 'Password reset token is required', 'VALIDATION');
        }
        const tokenHash = crypto.createHash('sha256').update(rawToken).digest('hex');
        const user = await this._userRepository.findByPasswordResetToken(tokenHash);
        if (!user ||
            !user.passwordResetExpiresAt ||
            new Date(user.passwordResetExpiresAt).getTime() < Date.now()) {
            throw new ApplicationError('EXPIRED_OR_INVALID_TOKEN', 'Password reset link is invalid or has expired. Please request a new one.', 'VALIDATION');
        }
        const newPasswordHash = await this._passwordHasher.hash(input.newPassword);
        await this._userRepository.updatePassword(user.id, newPasswordHash);
        return {
            success: true,
            message: 'Password has been updated successfully. You can now sign in.',
        };
    }
}
