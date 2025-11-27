/**
 * API Configuration
 * Centralized configuration for all API endpoints and settings
 */

export const API_CONFIG = {
    BASE_URL: process.env.REACT_APP_API_BASE_URL || '/api',
    ENDPOINTS: {
        AUTH: {
            OAUTH_LOGIN: '/oauth/login',
            SIGNOUT: '/oauth/signout',
        },
        ALUMNI: {
            REGISTER: '/alumni/register',
            SEARCH: '/alumni/search',
        },
    },
    TIMEOUT: 10000, // 10 seconds
} as const;

export default API_CONFIG;
