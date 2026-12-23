import { ApplicationError } from '../../../../shared/errors/applicationError.js';
export class RefreshTokenUseCase {
    _jwtService;
    _userRepository;
    constructor(_jwtService, _userRepository) {
        this._jwtService = _jwtService;
        this._userRepository = _userRepository;
    }
    async execute(input) {
        if (!input.refreshToken) {
            throw new ApplicationError('TOKEN_REQUIRED', 'Refresh token required', 'AUTHENTICATION');
        }
        const payload = this._jwtService.verifyRefreshToken(input.refreshToken);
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
        return {
            user: userResponse,
            accessToken,
            refreshToken,
        };
    }
}
