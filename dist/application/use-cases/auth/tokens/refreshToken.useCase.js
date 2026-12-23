import crypto from 'crypto';
import { ApplicationError } from '../../../../shared/errors/applicationError.js';
export class RefreshTokenUseCase {
    _jwtService;
    _userRepository;
    _sessionRepository;
    constructor(_jwtService, _userRepository, _sessionRepository) {
        this._jwtService = _jwtService;
        this._userRepository = _userRepository;
        this._sessionRepository = _sessionRepository;
    }
    async execute(input) {
        if (!input.refreshToken) {
            throw new ApplicationError('TOKEN_REQUIRED', 'Refresh token required', 'AUTHENTICATION');
        }
        const payload = this._jwtService.verifyRefreshToken(input.refreshToken);
        const tokenHash = crypto.createHash('sha256').update(input.refreshToken).digest('hex');
        let activeSession = null;
        if (this._sessionRepository) {
            activeSession = await this._sessionRepository.findByTokenHash(tokenHash);
            if (!activeSession) {
                throw new ApplicationError('SESSION_EXPIRED', 'Session has expired or was revoked', 'AUTHENTICATION');
            }
        }
        let userResponse = {
            id: payload.userId,
            email: '',
            name: '',
            role: payload.role,
        };
        if (this._userRepository) {
            const existingUser = await this._userRepository.findById(payload.userId);
            if (!existingUser) {
                throw new ApplicationError('USER_NOT_FOUND', 'User no longer exists', 'AUTHENTICATION');
            }
            userResponse = {
                id: existingUser.id,
                name: existingUser.name,
                email: existingUser.email,
                role: existingUser.role,
            };
        }
        const tokenPayload = { userId: payload.userId, role: payload.role };
        const accessToken = await Promise.resolve(this._jwtService.generate(tokenPayload));
        const refreshToken = await Promise.resolve(this._jwtService.generateRefreshToken(tokenPayload));
        if (this._sessionRepository && activeSession) {
            const newRefreshTokenHash = crypto.createHash('sha256').update(refreshToken).digest('hex');
            await this._sessionRepository.updateTokenHash(activeSession.id, newRefreshTokenHash);
        }
        return {
            user: userResponse,
            accessToken,
            refreshToken,
        };
    }
}
