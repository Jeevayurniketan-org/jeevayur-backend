import { ScryptPasswordService } from '../services/scryptPassword.service.js';
import { JwtTokenService } from '../services/jwtToken.service.js';
import { ExpressCookieService } from '../services/expressCookie.service.js';
export function buildServices(config) {
    const passwordService = new ScryptPasswordService();
    const tokenService = new JwtTokenService({
        accessTokenSecret: config.accessTokenSecret,
        refreshTokenSecret: config.refreshTokenSecret,
        accessTokenExpiresIn: config.accessTokenExpiresIn,
        refreshTokenExpiresIn: config.refreshTokenExpiresIn,
    });
    const cookieService = new ExpressCookieService(config);
    return {
        passwordService,
        tokenService,
        cookieService,
    };
}
