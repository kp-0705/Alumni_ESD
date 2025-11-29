/**
 * Search Form Component
 * Handles alumni search business logic and displays the search UI with results
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AxiosError } from 'axios';
import { alumniService } from '../../../services';
import { SearchFormData, AlumniData } from '../types/alumni.types';

const SearchForm: React.FC = () => {
    const [message, setMessage] = useState<string>('');
    const [searchData, setSearchData] = useState<SearchFormData>({
        passingYear: '',
        firstName: '',
        lastName: '',
    });
    const [searchResults, setSearchResults] = useState<AlumniData[]>([]);
    const navigate = useNavigate();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
        setSearchData({ ...searchData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
        e.preventDefault();
        console.log('Search submitted with data:', searchData);

        try {
            const response = await alumniService.search(searchData);
            console.log('Search response:', response);

            if (response.alumni && response.alumni.length > 0) {
                setSearchResults(response.alumni);
                setMessage(`Successfully found ${response.alumni.length} alumni! Redirecting to dashboard...`);
                console.log('Alumni found! Redirecting to dashboard...');
                // Redirect to dashboard after a short delay to show success message
                setTimeout(() => {
                    navigate('/dashboard');
                }, 1500);
            } else {
                setSearchResults([]);
                setMessage('No alumni found matching your search criteria.');
                console.log('No alumni found');
            }
        } catch (err) {
            const error = err as AxiosError;
            console.error('Search error:', error);
            console.error('Error response:', error.response);
            setSearchResults([]);

            if (error.response?.status === 403 || error.response?.status === 401) {
                setMessage('Please sign in with Google to search for alumni.');
                // Redirect to login/OAuth
                setTimeout(() => {
                    window.location.href = '/';
                }, 2000);
            } else if (error.response?.status === 404) {
                setMessage('Alumni not found. You can register below.');
            } else {
                setMessage(`An error occurred: ${error.message}. Please try again.`);
            }
        }
    };

    return (
        <div className="min-h-screen gradient-bg-secondary flex items-center justify-center px-4 py-12 relative overflow-hidden">
            {/* Animated Background */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
                <div className="absolute bottom-1/3 right-1/3 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>
            </div>

            <div className="relative z-10 w-full max-w-4xl space-y-6">
                {/* Search Form */}
                <div className="glass-strong p-8 md:p-10 rounded-3xl shadow-2xl animate-fade-in-up">
                    <h2 className="text-4xl font-extrabold text-white mb-6 text-center text-glow">
                        Search Alumni
                    </h2>
                    <p className="text-white/80 text-center mb-8">
                        Find and connect with fellow alumni
                    </p>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* First Name */}
                        <div>
                            <label htmlFor="firstName" className="block text-sm font-semibold text-white mb-2">
                                First Name
                            </label>
                            <input
                                type="text"
                                name="firstName"
                                id="firstName"
                                placeholder="Enter first name"
                                value={searchData.firstName}
                                onChange={handleChange}
                                className="input-modern w-full text-gray-800 placeholder-gray-400"
                            />
                        </div>

                        {/* Last Name */}
                        <div>
                            <label htmlFor="lastName" className="block text-sm font-semibold text-white mb-2">
                                Last Name
                            </label>
                            <input
                                type="text"
                                name="lastName"
                                id="lastName"
                                placeholder="Enter last name"
                                value={searchData.lastName}
                                onChange={handleChange}
                                className="input-modern w-full text-gray-800 placeholder-gray-400"
                            />
                        </div>

                        {/* Passing Year */}
                        <div>
                            <label htmlFor="passingYear" className="block text-sm font-semibold text-white mb-2">
                                Passing Year
                            </label>
                            <input
                                type="number"
                                name="passingYear"
                                id="passingYear"
                                placeholder="Enter passing year"
                                value={searchData.passingYear}
                                onChange={handleChange}
                                className="input-modern w-full text-gray-800 placeholder-gray-400"
                            />
                        </div>

                        {/* Message */}
                        {message && (
                            <div className={`p-4 rounded-xl text-center font-medium animate-scale-in ${message.includes("Successfully") || message.includes("found")
                                ? "bg-green-500/20 text-green-100 border border-green-400/30"
                                : "bg-red-500/20 text-red-100 border border-red-400/30"
                                }`}>
                                {message}
                            </div>
                        )}

                        {/* Search Button */}
                        <button
                            type="submit"
                            className="w-full py-4 px-6 rounded-xl font-bold text-lg transition-all duration-300 bg-white text-purple-600 hover-lift hover-glow shadow-lg"
                        >
                            Search Alumni
                        </button>

                        <div className="text-center mt-4">
                            <p className="text-white/70 mb-2">New Alumni?</p>
                            <button
                                type="button"
                                onClick={() => window.location.href = "/register"}
                                className="text-white font-semibold hover:text-purple-300 transition-colors underline"
                            >
                                Register here
                            </button>
                        </div>
                    </form>
                </div>

                {/* Search Results */}
                {searchResults && searchResults.length > 0 && (
                    <div className="glass-strong p-8 rounded-3xl shadow-2xl animate-fade-in-up">
                        <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                            Alumni Found ({searchResults.length})
                        </h3>
                        <div className="space-y-4">
                            {searchResults.map((alumni, index) => (
                                <div key={alumni.id || index} className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <p className="text-sm text-white/60 mb-1">Name</p>
                                            <p className="text-white font-bold text-lg">{alumni.firstName} {alumni.lastName}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-white/60 mb-1">Email</p>
                                            <p className="text-white">{alumni.email}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-white/60 mb-1">Contact</p>
                                            <p className="text-white">{alumni.contactNo || 'N/A'}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-white/60 mb-1">Graduation Year</p>
                                            <p className="text-white font-semibold">{alumni.passingYear || 'N/A'}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-white/60 mb-1">Joining Year</p>
                                            <p className="text-white">{alumni.joiningYear || 'N/A'}</p>
                                        </div>
                                        <div className="md:col-span-2">
                                            <p className="text-sm text-white/60 mb-1">Address</p>
                                            <p className="text-white">{alumni.address || 'N/A'}</p>
                                        </div>

                                        {/* Education Section */}
                                        {alumni.education && alumni.education.length > 0 && (
                                            <div className="md:col-span-2 mt-4 pt-4 border-t border-white/10">
                                                <p className="text-sm text-white/60 mb-2 font-semibold">Further Education</p>
                                                {alumni.education.map((edu, eduIndex) => (
                                                    <div key={eduIndex} className="text-white text-sm mb-2">
                                                        <span className="font-medium">{edu.degree}</span>
                                                        {edu.collegeName && <span className="text-white/70"> - {edu.collegeName}</span>}
                                                        {edu.passingYear && <span className="text-white/60"> ({edu.passingYear})</span>}
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SearchForm;
