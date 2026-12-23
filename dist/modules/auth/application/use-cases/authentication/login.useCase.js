import { ApplicationError } from '../../../../../shared/errors/applicationError.js';
import { UserMapper } from '../../../infrastructure/mappers/user.mapper.js';
export class LoginUseCase {
    _userRepository;
    _passwordHasher;
    _jwtService;
    constructor(_userRepository, _passwordHasher, _jwtService) {
        this._userRepository = _userRepository;
        this._passwordHasher = _passwordHasher;
        this._jwtService = _jwtService;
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
        return {
            user: UserMapper.toDto(user),
            accessToken,
            refreshToken,
            rememberMe: Boolean(input.rememberMe),
        };
    }
}
