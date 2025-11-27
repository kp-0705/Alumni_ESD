/**
 * OAuth Callback Page
 * Handles redirect from backend after successful Google OAuth
 */

import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const OAuthCallback: React.FC = () => {
    const navigate = useNavigate();

    useEffect(() => {
        // The backend will automatically redirect to /dashboard after setting cookies
        // This component is just a placeholder in case the redirect is slow
        // After a short delay, manually navigate to dashboard
        const timer = setTimeout(() => {
            navigate('/dashboard');
        }, 1000);

        return () => clearTimeout(timer);
    }, [navigate]);

    return (
        <div className="min-h-screen gradient-bg-secondary flex items-center justify-center px-4">
            <div className="glass-strong rounded-3xl p-12 text-center">
                <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-white mx-auto mb-6"></div>
                <h2 className="text-2xl font-bold text-white mb-2">Completing Sign In...</h2>
                <p className="text-white/70">Please wait while we set up your session</p>
            </div>
        </div>
    );
};

export default OAuthCallback;
