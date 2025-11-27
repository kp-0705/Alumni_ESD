/**
 * Authentication Service
 * Handles all authentication-related API calls
 */

import httpClient from './http-client';
import API_CONFIG from '../../config/api.config';

export const authService = {
    /**
     * Initiate OAuth2 login flow
     * Redirects to backend which will redirect to Google
     */
    initiateOAuthLogin: (): void => {
        // Must use direct backend URL for browser redirect (proxy only works for AJAX)
        const oauthUrl = `http://localhost:8080/api${API_CONFIG.ENDPOINTS.AUTH.OAUTH_LOGIN}`;
        window.location.href = oauthUrl;
    },

    /**
     * Logout - clears session and cookies
     */
    logout: async (): Promise<void> => {
        try {
            await httpClient.post(
                API_CONFIG.ENDPOINTS.AUTH.SIGNOUT,
                {},
                {
                    withCredentials: true, // Include cookies in request
                }
            );
            // Clear any local state
            localStorage.clear();
        } catch (error) {
            console.error('Logout failed', error);
            // Clear local state even if server request fails
            localStorage.clear();
            throw error;
        }
    },
};

export default authService;
