import { AppError } from '../../../shared/errors/app.error.js';
import { StatusMessage } from '../../../shared/errors/status.mapper.js';
import { UserMapper } from '../../../infrastructure/mappers/user.mapper.js';
export class LoginUseCase {
    users;
    passwords;
    tokens;
    constructor(users, passwords, tokens) {
        this.users = users;
        this.passwords = passwords;
        this.tokens = tokens;
    }
    async execute(input) {
        const email = input.email.trim().toLowerCase();
        const user = await this.users.findByEmail(email);
        if (!user || !(await this.passwords.compare(input.password, user.passwordHash))) {
            throw new AppError(StatusMessage.UNAUTHORIZED, 'Invalid email or password');
        }
        const tokenPayload = { userId: user.id, role: user.role };
        const accessToken = await this.tokens.signAccessToken(tokenPayload);
        const refreshToken = await this.tokens.signRefreshToken(tokenPayload);
        return {
            user: UserMapper.toAuthenticatedUser(user),
            accessToken,
            refreshToken,
            rememberMe: input.rememberMe ?? false,
        };
    }
}
