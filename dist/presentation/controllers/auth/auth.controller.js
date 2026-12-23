import { BaseController } from '../../../shared/base/controller/baseController.js';
import { ApplicationError } from '../../../shared/errors/applicationError.js';
import { extractClientInfo } from '../../../shared/utils/clientInfo.js';
import { hashSha256 } from '../../../shared/utils/crypto.js';
export class AuthController extends BaseController {
    _loginUseCase;
    _refreshTokenUseCase;
    _forgotPasswordUseCase;
    _resetPasswordUseCase;
    _verifyResetTokenUseCase;
    _cookies;
    _config;
    _updateProfileUseCase;
    _getCurrentUserUseCase;
    _logoutUseCase;
    _getUserSessionsUseCase;
    _revokeSessionUseCase;
    constructor(_loginUseCase, _refreshTokenUseCase, _forgotPasswordUseCase, _resetPasswordUseCase, _verifyResetTokenUseCase, _cookies, _config, _updateProfileUseCase, _getCurrentUserUseCase, _logoutUseCase, _getUserSessionsUseCase, _revokeSessionUseCase) {
        super();
        this._loginUseCase = _loginUseCase;
        this._refreshTokenUseCase = _refreshTokenUseCase;
        this._forgotPasswordUseCase = _forgotPasswordUseCase;
        this._resetPasswordUseCase = _resetPasswordUseCase;
        this._verifyResetTokenUseCase = _verifyResetTokenUseCase;
        this._cookies = _cookies;
        this._config = _config;
        this._updateProfileUseCase = _updateProfileUseCase;
        this._getCurrentUserUseCase = _getCurrentUserUseCase;
        this._logoutUseCase = _logoutUseCase;
        this._getUserSessionsUseCase = _getUserSessionsUseCase;
        this._revokeSessionUseCase = _revokeSessionUseCase;
    }
    login = async (req, res, next) => {
        try {
            const clientInfo = extractClientInfo(req);
            const existingRefreshToken = req.cookies?.[this._config.refreshCookieName] ||
                req.signedCookies?.[this._config.refreshCookieName];
            const oldTokenHash = existingRefreshToken ? hashSha256(existingRefreshToken) : null;
            const result = await this._loginUseCase.execute({
                email: req.body.email,
                password: req.body.password,
                rememberMe: req.body.rememberMe,
                ipAddress: clientInfo.ipAddress,
                device: clientInfo.device,
                city: clientInfo.city,
                country: clientInfo.country,
                oldTokenHash,
            });
            this._cookies.setRefreshToken(res, result.refreshToken, result.rememberMe);
            this._cookies.setAccessToken(res, result.accessToken, result.rememberMe);
            this.sendSuccess(res, 'Login successful', {
                user: result.user,
                accessToken: result.accessToken,
            });
        }
        catch (err) {
            next(err);
        }
    };
    refresh = async (req, res, next) => {
        try {
            const refreshToken = req.cookies?.[this._config.refreshCookieName] ||
                req.signedCookies?.[this._config.refreshCookieName] ||
                req.body?.refreshToken;
            if (!refreshToken) {
                throw new ApplicationError('TOKEN_REQUIRED', 'Refresh token required', 'AUTHENTICATION');
            }
            const result = await this._refreshTokenUseCase.execute({ refreshToken });
            this._cookies.setRefreshToken(res, result.refreshToken, true);
            this._cookies.setAccessToken(res, result.accessToken, true);
            this.sendSuccess(res, 'Token refreshed successfully', {
                user: result.user,
                accessToken: result.accessToken,
            });
        }
        catch (err) {
            next(err);
        }
    };
    forgotPassword = async (req, res, next) => {
        try {
            const result = await this._forgotPasswordUseCase.execute({
                email: req.body.email,
            });
            this.sendSuccess(res, result.message);
        }
        catch (err) {
            next(err);
        }
    };
    resetPassword = async (req, res, next) => {
        try {
            const result = await this._resetPasswordUseCase.execute({
                token: req.body.token,
                newPassword: req.body.newPassword,
            });
            this.sendSuccess(res, result.message);
        }
        catch (err) {
            next(err);
        }
    };
    verifyResetToken = async (req, res, next) => {
        try {
            const rawToken = req.query.token;
            const token = Array.isArray(rawToken) ? String(rawToken[0]) : String(rawToken || '');
            const result = await this._verifyResetTokenUseCase.execute({ token });
            this.sendSuccess(res, result.message, result);
        }
        catch (err) {
            next(err);
        }
    };
    logout = async (req, res, next) => {
        try {
            const refreshToken = req.cookies?.[this._config.refreshCookieName] ||
                req.signedCookies?.[this._config.refreshCookieName] ||
                req.body?.refreshToken;
            if (this._logoutUseCase) {
                await this._logoutUseCase.execute({ refreshToken });
            }
            this._cookies.clearAuthCookies(res);
            this.sendNoContent(res);
        }
        catch (err) {
            next(err);
        }
    };
    me = async (req, res, next) => {
        try {
            if (!req.auth) {
                throw new ApplicationError('UNAUTHORIZED', 'Authentication required', 'AUTHENTICATION');
            }
            if (this._getCurrentUserUseCase) {
                try {
                    const user = await this._getCurrentUserUseCase.execute({ userId: req.auth.userId });
                    this.sendSuccess(res, 'Current user retrieved successfully', { user });
                    return;
                }
                catch {
                }
            }
            this.sendSuccess(res, 'Current user session retrieved', {
                user: req.auth,
            });
        }
        catch (err) {
            next(err);
        }
    };
    getSessions = async (req, res, next) => {
        try {
            if (!req.auth) {
                throw new ApplicationError('UNAUTHORIZED', 'Authentication required', 'AUTHENTICATION');
            }
            if (!this._getUserSessionsUseCase) {
                this.sendSuccess(res, 'Sessions retrieved', { sessions: [] });
                return;
            }
            const refreshToken = req.cookies?.[this._config.refreshCookieName] ||
                req.signedCookies?.[this._config.refreshCookieName];
            const clientInfo = extractClientInfo(req);
            const result = await this._getUserSessionsUseCase.execute({
                userId: req.auth.userId,
                refreshToken,
                currentDevice: clientInfo.device,
            });
            this.sendSuccess(res, 'Sessions retrieved successfully', result);
        }
        catch (err) {
            next(err);
        }
    };
    revokeSession = async (req, res, next) => {
        try {
            if (!req.auth) {
                throw new ApplicationError('UNAUTHORIZED', 'Authentication required', 'AUTHENTICATION');
            }
            const rawSessionId = req.params.sessionId;
            const sessionId = Array.isArray(rawSessionId) ? rawSessionId[0] : rawSessionId;
            if (!sessionId || typeof sessionId !== 'string') {
                throw new ApplicationError('VALIDATION_ERROR', 'Session ID is required', 'VALIDATION');
            }
            if (this._revokeSessionUseCase) {
                await this._revokeSessionUseCase.execute({
                    userId: req.auth.userId,
                    sessionId,
                });
            }
            this.sendSuccess(res, 'Session revoked successfully');
        }
        catch (err) {
            next(err);
        }
    };
    updateProfile = async (req, res, next) => {
        try {
            if (!req.auth?.userId) {
                throw new ApplicationError('UNAUTHORIZED', 'Authentication required', 'AUTHENTICATION');
            }
            if (!this._updateProfileUseCase) {
                throw new ApplicationError('INTERNAL_ERROR', 'Update profile use case not configured', 'INTERNAL');
            }
            const result = await this._updateProfileUseCase.execute({
                userId: req.auth.userId,
                name: req.body?.name,
                email: req.body?.email,
                phone: req.body?.phone,
            });
            this.sendSuccess(res, 'Profile updated successfully', result);
        }
        catch (err) {
            next(err);
        }
    };
}
