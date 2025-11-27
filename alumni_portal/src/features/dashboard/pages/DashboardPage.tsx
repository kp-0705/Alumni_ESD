/**
 * Dashboard Page
 * Modern dashboard with glassmorphism and gradient effects
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { authService, alumniService } from '../../../services';

const DashboardPage: React.FC = () => {
    const navigate = useNavigate();

    const handleLogout = async (): Promise<void> => {
        try {
            await authService.logout();
            navigate('/login');
        } catch (error) {
            console.error('Logout error:', error);
            // Redirect to login even on error
            navigate('/login');
        }
    };



    return (
        <div className="min-h-screen gradient-bg relative overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '3s' }}></div>
            </div>

            {/* Main Content */}
            <div className="relative z-10 container mx-auto px-4 py-12">
                {/* Header */}
                <div className="glass-strong rounded-3xl p-8 mb-8 animate-fade-in-up">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <div>
                            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-2 text-glow">
                                Welcome Back!
                            </h1>
                            <p className="text-white/80 text-lg">
                                Your Alumni Dashboard
                            </p>
                        </div>
                        <button
                            onClick={handleLogout}
                            className="px-6 py-3 bg-white/20 hover:bg-white/30 text-white font-semibold rounded-xl transition-all duration-300 hover-lift backdrop-blur-md border border-white/30 flex items-center gap-2"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                            </svg>
                            Logout
                        </button>
                    </div>
                </div>

                {/* Dashboard Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                    {/* Profile Card */}
                    <div className="glass rounded-2xl p-6 hover-lift">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl flex items-center justify-center mb-4">
                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                        </div>
                        <h3 className="text-white font-bold text-xl mb-2">Profile</h3>
                        <p className="text-white/70 text-sm mb-4">
                            Manage your alumni profile and information
                        </p>
                        <button className="text-white font-semibold text-sm hover:underline">
                            View Profile →
                        </button>
                    </div>

                    {/* Network Card */}
                    <div className="glass rounded-2xl p-6 hover-lift" style={{ animationDelay: '0.1s' }}>
                        <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-purple-600 rounded-xl flex items-center justify-center mb-4">
                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                        </div>
                        <h3 className="text-white font-bold text-xl mb-2">Network</h3>
                        <p className="text-white/70 text-sm mb-4">
                            Connect with fellow alumni worldwide
                        </p>
                        <button className="text-white font-semibold text-sm hover:underline">
                            Browse Alumni →
                        </button>
                    </div>

                    {/* Events Card */}
                    <div className="glass rounded-2xl p-6 hover-lift" style={{ animationDelay: '0.2s' }}>
                        <div className="w-12 h-12 bg-gradient-to-br from-pink-400 to-pink-600 rounded-xl flex items-center justify-center mb-4">
                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                        </div>
                        <h3 className="text-white font-bold text-xl mb-2">Events</h3>
                        <p className="text-white/70 text-sm mb-4">
                            Upcoming alumni events and gatherings
                        </p>
                        <button className="text-white font-semibold text-sm hover:underline">
                            View Events →
                        </button>
                    </div>

                    {/* Opportunities Card */}
                    <div className="glass rounded-2xl p-6 hover-lift" style={{ animationDelay: '0.3s' }}>
                        <div className="w-12 h-12 bg-gradient-to-br from-teal-400 to-teal-600 rounded-xl flex items-center justify-center mb-4">
                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                        </div>
                        <h3 className="text-white font-bold text-xl mb-2">Opportunities</h3>
                        <p className="text-white/70 text-sm mb-4">
                            Career opportunities and job postings
                        </p>
                        <button className="text-white font-semibold text-sm hover:underline">
                            Explore Jobs →
                        </button>
                    </div>

                    {/* Messages Card */}
                    <div className="glass rounded-2xl p-6 hover-lift" style={{ animationDelay: '0.4s' }}>
                        <div className="w-12 h-12 bg-gradient-to-br from-indigo-400 to-indigo-600 rounded-xl flex items-center justify-center mb-4">
                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                            </svg>
                        </div>
                        <h3 className="text-white font-bold text-xl mb-2">Messages</h3>
                        <p className="text-white/70 text-sm mb-4">
                            Connect and communicate with alumni
                        </p>
                        <button className="text-white font-semibold text-sm hover:underline">
                            Open Messages →
                        </button>
                    </div>

                    {/* Settings Card */}
                    <div className="glass rounded-2xl p-6 hover-lift" style={{ animationDelay: '0.5s' }}>
                        <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-orange-600 rounded-xl flex items-center justify-center mb-4">
                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                        </div>
                        <h3 className="text-white font-bold text-xl mb-2">Settings</h3>
                        <p className="text-white/70 text-sm mb-4">
                            Manage your account and preferences
                        </p>
                        <button className="text-white font-semibold text-sm hover:underline">
                            Open Settings →
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardPage;
