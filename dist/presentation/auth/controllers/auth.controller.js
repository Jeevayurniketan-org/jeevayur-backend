import { BaseController } from '../../../shared/base/controller/baseController.js';
import { UserMapper } from '../../../infrastructure/auth/mappers/user.mapper.js';
import { ApplicationError } from '../../../shared/errors/applicationError.js';
export class AuthController extends BaseController {
    _loginUseCase;
    _refreshTokenUseCase;
    _cookies;
    _config;
    _userRepository;
    constructor(_loginUseCase, _refreshTokenUseCase, _cookies, _config, _userRepository) {
        super();
        this._loginUseCase = _loginUseCase;
        this._refreshTokenUseCase = _refreshTokenUseCase;
        this._cookies = _cookies;
        this._config = _config;
        this._userRepository = _userRepository;
    }
    login = async (req, res, next) => {
        try {
            const result = await this._loginUseCase.execute({
                email: req.body.email,
                password: req.body.password,
                rememberMe: req.body.rememberMe,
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
            this._cookies.setRefreshToken(res, result.refreshToken);
            this._cookies.setAccessToken(res, result.accessToken);
            this.sendSuccess(res, 'Token refreshed successfully', {
                user: result.user,
                accessToken: result.accessToken,
            });
        }
        catch (err) {
            next(err);
        }
    };
    logout = (_req, res) => {
        this._cookies.clearAuthCookies(res);
        this.sendNoContent(res);
    };
    me = async (req, res, next) => {
        try {
            if (!req.auth) {
                throw new ApplicationError('UNAUTHORIZED', 'Authentication required', 'AUTHENTICATION');
            }
            if (this._userRepository) {
                const user = await this._userRepository.findById(req.auth.userId);
                if (user) {
                    this.sendSuccess(res, 'Current user retrieved successfully', {
                        user: UserMapper.toDto(user),
                    });
                    return;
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
}
