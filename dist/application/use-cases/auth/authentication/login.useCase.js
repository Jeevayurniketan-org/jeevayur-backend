import crypto from 'crypto';
import { ApplicationError } from '../../../../shared/errors/applicationError.js';
import { Logger } from '../../../../shared/logging/Logger.js';
export class LoginUseCase {
    _userRepository;
    _passwordHasher;
    _jwtService;
    _sessionRepository;
    _emailService;
    _frontendUrl;
    constructor(_userRepository, _passwordHasher, _jwtService, _sessionRepository, _emailService, _frontendUrl) {
        this._userRepository = _userRepository;
        this._passwordHasher = _passwordHasher;
        this._jwtService = _jwtService;
        this._sessionRepository = _sessionRepository;
        this._emailService = _emailService;
        this._frontendUrl = _frontendUrl;
    }
    async execute(input) {
        const email = input.email.trim().toLowerCase();
        const user = await this._userRepository.findByEmail(email);
        if (!user) {
            throw new ApplicationError('USER_NOT_FOUND', 'Invalid email or password', 'AUTHENTICATION');
        }
        const isValid = await this._passwordHasher.compare(input.password, user.passwordHash);
        if (!isValid) {
            throw new ApplicationError('INVALID_CREDENTIALS', 'Invalid email or password', 'AUTHENTICATION');
        }
        const tokenPayload = { userId: user.id, role: user.role };
        const accessToken = await Promise.resolve(this._jwtService.generate(tokenPayload));
        const refreshToken = await Promise.resolve(this._jwtService.generateRefreshToken(tokenPayload));
        if (this._sessionRepository) {
            const tokenHash = crypto.createHash('sha256').update(refreshToken).digest('hex');
            await this._sessionRepository.create({
                userId: user.id,
                tokenHash,
                ipAddress: input.ipAddress || '127.0.0.1',
                device: input.device || 'Unknown Device',
                city: input.city ?? null,
                country: input.country ?? null,
            });
        }
        if (this._emailService && this._frontendUrl) {
            const manageSessionsUrl = `${this._frontendUrl}/doctor/settings`;
            this._emailService
                .sendNewLoginAlertEmail({
                toEmail: user.email,
                recipientName: user.name,
                device: input.device || 'Unknown Device',
                ipAddress: input.ipAddress || '127.0.0.1',
                city: input.city ?? null,
                country: input.country ?? null,
                loginTime: new Date(),
                manageSessionsUrl,
            })
                .catch((err) => {
                Logger.error(`[LoginUseCase] Failed to send new login notification email: ${err}`);
            });
        }
        return {
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
                createdAt: user.createdAt,
            },
            accessToken,
            refreshToken,
            rememberMe: Boolean(input.rememberMe),
        };
    }
}
