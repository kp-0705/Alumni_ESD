/**
 * Authentication Types
 * Type definitions for authentication-related functionality
 */

// API Response Types
export interface LoginResponse {
    token?: string;
    message?: string;
}

export interface GoogleVerifyResponse {
    email: string;
    firstName: string;
    lastName: string;
}

// Component Props Types
export interface LoginFormProps {
    onLoginSuccess: (token: string) => void;
}

export interface LoginPageProps {
    email: string;
    setEmail: (email: string) => void;
    password: string;
    setPassword: (password: string) => void;
    handleLogin: () => void;
    message: string;
    isGoogleVerified: boolean;
    statusMessage: string;
    handleGoogleSuccess: (credentialResponse: any) => void;
    handleGoogleError: () => void;
}
