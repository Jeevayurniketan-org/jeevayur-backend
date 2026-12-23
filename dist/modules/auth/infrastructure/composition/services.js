import { ScryptPasswordService } from '../services/scryptPassword.service.js';
import { JwtTokenService } from '../services/jwtToken.service.js';
import { ExpressCookieService } from '../services/expressCookie.service.js';
export function buildAuthServices(config) {
    return {
        passwordHasher: new ScryptPasswordService(),
        jwtService: new JwtTokenService({
            accessTokenSecret: config.accessTokenSecret,
            refreshTokenSecret: config.refreshTokenSecret,
            accessTokenExpiresIn: config.accessTokenExpiresIn,
            refreshTokenExpiresIn: config.refreshTokenExpiresIn,
        }),
        cookieService: new ExpressCookieService(config),
    };
}
