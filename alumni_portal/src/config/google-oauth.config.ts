/**
 * Google OAuth Configuration
 * Configuration for Google OAuth authentication
 */

export const GOOGLE_OAUTH_CONFIG = {
    CLIENT_ID:
        process.env.REACT_APP_GOOGLE_CLIENT_ID ||
        '494610632148-cpjpnr1t216o0qe9g08ckd19act48vao.apps.googleusercontent.com',
} as const;

export default GOOGLE_OAUTH_CONFIG;
