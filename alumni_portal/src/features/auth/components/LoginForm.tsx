/**
 * Login Form Component
 * Handles OAuth2 login flow with Google
 */

import React from 'react';
import { authService } from '../../../services';
import LoginPage from '../pages/LoginPage';

const LoginForm: React.FC = () => {
    const handleGoogleLogin = (): void => {
        authService.initiateOAuthLogin();
    };

    return <LoginPage handleGoogleLogin={handleGoogleLogin} />;
};

export default LoginForm;
