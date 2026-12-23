import { ApplicationError } from '../../../../shared/errors/applicationError.js';
import { Logger } from '../../../../shared/logging/Logger.js';
import { hashSha256 } from '../../../../shared/utils/crypto.js';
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
        let accessToken;
        let refreshToken;
        if (this._sessionRepository) {
            if (input.oldTokenHash) {
                await this._sessionRepository.deleteByTokenHash(input.oldTokenHash);
            }
            const existingSessions = await this._sessionRepository.findByUserId(user.id);
            const targetDevice = input.device || 'Unknown Device';
            const duplicateSessions = existingSessions.filter((s) => s.device === targetDevice);
            for (const s of duplicateSessions) {
                await this._sessionRepository.deleteById(s.id);
            }
            const remainingSessions = existingSessions.filter((s) => s.device !== targetDevice);
            if (remainingSessions.length >= 5) {
                const sorted = [...remainingSessions].sort((a, b) => new Date(a.lastActiveAt).getTime() - new Date(b.lastActiveAt).getTime());
                const excess = sorted.slice(0, remainingSessions.length - 4);
                for (const s of excess) {
                    await this._sessionRepository.deleteById(s.id);
                }
            }
            refreshToken = await Promise.resolve(this._jwtService.generateRefreshToken(tokenPayload));
            const tokenHash = hashSha256(refreshToken);
            const session = await this._sessionRepository.create({
                userId: user.id,
                tokenHash,
                ipAddress: input.ipAddress || '127.0.0.1',
                device: targetDevice,
                city: input.city ?? null,
                country: input.country ?? null,
            });
            accessToken = await Promise.resolve(this._jwtService.generate({ ...tokenPayload, sessionId: session.id }));
        }
        else {
            accessToken = await Promise.resolve(this._jwtService.generate(tokenPayload));
            refreshToken = await Promise.resolve(this._jwtService.generateRefreshToken(tokenPayload));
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
