/**
 * App Component
 * Root application component with routing
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Pages
import HomePage from './features/home/pages/HomePage';
import DashboardPage from './features/dashboard/pages/DashboardPage';

// Features
import LoginForm from './features/auth/components/LoginForm';
import OAuthCallback from './features/auth/pages/OAuthCallback';
import RegistrationForm from './features/alumni/components/RegistrationForm';
import SearchForm from './features/alumni/components/SearchForm';

import RequireAuth from './features/auth/components/RequireAuth';

const App: React.FC = () => {
    return (
        <Router>
            <div className="min-h-screen">
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route
                        path="/search"
                        element={
                            <RequireAuth>
                                <SearchForm />
                            </RequireAuth>
                        }
                    />
                    <Route path="/login" element={<LoginForm />} />
                    <Route path="/oauth/callback" element={<OAuthCallback />} />
                    <Route
                        path="/dashboard"
                        element={
                            <RequireAuth>
                                <DashboardPage />
                            </RequireAuth>
                        }
                    />
                    <Route
                        path="/register"
                        element={
                            <RequireAuth>
                                <RegistrationForm />
                            </RequireAuth>
                        }
                    />
                </Routes>
            </div>
        </Router>
    );
};

export default App;
