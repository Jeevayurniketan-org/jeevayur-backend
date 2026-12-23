export class ExpressCookieService {
    config;
    constructor(config) {
        this.config = config;
    }
    getBaseCookieOptions() {
        const options = {
            httpOnly: this.config.cookieHttpOnly,
            secure: this.config.cookieSecure,
            sameSite: this.config.cookieSameSite,
            path: this.config.cookiePath,
            signed: this.config.cookieSigned,
        };
        if (this.config.cookieDomain) {
            options.domain = this.config.cookieDomain;
        }
        return options;
    }
    setAccessToken(res, token, rememberMe = false) {
        const options = this.getBaseCookieOptions();
        if (rememberMe) {
            options.maxAge = this.config.rememberMeMaxAge;
        }
        else if (this.config.cookieSessionMaxAge !== undefined) {
            options.maxAge = this.config.cookieSessionMaxAge;
        }
        res.cookie(this.config.authCookieName, token, options);
    }
    clearAccessToken(res) {
        res.clearCookie(this.config.authCookieName, this.getBaseCookieOptions());
    }
    setRefreshToken(res, token, rememberMe = false) {
        res.clearCookie('refresh_token', { ...this.getBaseCookieOptions(), path: '/api/auth' });
        res.clearCookie('refresh_token', this.getBaseCookieOptions());
        const options = this.getBaseCookieOptions();
        options.path = this.config.refreshCookiePath;
        options.httpOnly = true;
        if (rememberMe) {
            options.maxAge = this.config.rememberMeMaxAge;
        }
        else {
            options.maxAge = this.config.refreshCookieMaxAge;
        }
        res.cookie(this.config.refreshCookieName, token, options);
    }
    clearRefreshToken(res) {
        const options = this.getBaseCookieOptions();
        options.path = this.config.refreshCookiePath;
        res.clearCookie(this.config.refreshCookieName, options);
    }
    clearAuthCookies(res) {
        this.clearAccessToken(res);
        this.clearRefreshToken(res);
        res.clearCookie('refresh_token', { ...this.getBaseCookieOptions(), path: '/api/auth' });
        res.clearCookie('refresh_token', this.getBaseCookieOptions());
    }
}
