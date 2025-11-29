/**
 * Registration Form Component
 * Handles registration business logic and displays the registration UI
 */

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { RegistrationFormData, OrganizationData } from '../types/alumni.types';
import alumniService from '../../../services/api/alumni.service';

const RegistrationForm: React.FC = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState<RegistrationFormData>({
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        contactNo: '',
        address: '',
        joiningYear: '',
        passingYear: '',
        education: [{ degree: '', passingYear: '', joiningYear: '', collegeName: '', address: '' }],
        organizations: [{ name: '', position: '', joiningDate: '', leavingDate: '' }],
    });
    const [statusMessage, setStatusMessage] = useState<string>('');
    const [availableOrganizations, setAvailableOrganizations] = useState<OrganizationData[]>([]);

    useEffect(() => {
        const fetchOrganizations = async () => {
            const orgs = await alumniService.getOrganizations();
            setAvailableOrganizations(orgs);
        };
        fetchOrganizations();
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>): void => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleEducationChange = (index: number, field: string, value: string) => {
        const newEducation = [...formData.education];
        newEducation[index] = { ...newEducation[index], [field]: value };
        setFormData({ ...formData, education: newEducation });
    };

    const handleOrganizationChange = (index: number, field: string, value: string) => {
        const newOrganizations = [...formData.organizations];
        newOrganizations[index] = { ...newOrganizations[index], [field]: value };
        setFormData({ ...formData, organizations: newOrganizations });
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
        e.preventDefault();

        try {
            await alumniService.register(formData);
            setStatusMessage('Registration successful! Redirecting to login...');
            setTimeout(() => navigate('/login'), 2000);
        } catch (error) {
            console.error('Registration failed', error);
            setStatusMessage('Registration failed. Please try again.');
        }
    };

    return (
        <div className="min-h-screen gradient-bg py-12 px-4 relative overflow-hidden">
            {/* Animated Background */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-20 left-20 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
                <div className="absolute bottom-20 right-20 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '3s' }}></div>
            </div>

            <div className="relative z-10 max-w-4xl mx-auto">
                {/* Header */}
                <div className="glass-strong rounded-3xl p-8 mb-8 animate-fade-in-up">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-extrabold text-white text-glow">
                                Alumni Registration
                            </h2>
                            <p className="text-white/70 mt-2">Join our alumni network</p>
                        </div>
                        <button
                            onClick={() => navigate('/search')}
                            className="px-6 py-3 bg-white/20 hover:bg-white/30 text-white font-semibold rounded-xl transition-all duration-300 hover-lift backdrop-blur-md border border-white/30 flex items-center gap-2"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                            </svg>
                            Go Back
                        </button>
                    </div>
                </div>

                {/* Registration Form */}
                <div className="glass-strong rounded-3xl p-8 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Personal Information Section */}
                        <div className="col-span-1 md:col-span-2">
                            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                                <span className="w-8 h-8 bg-purple-500/30 rounded-lg flex items-center justify-center text-sm">1</span>
                                Personal Information
                            </h3>
                        </div>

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
                                value={formData.firstName}
                                onChange={handleChange}
                                className="input-modern w-full text-gray-800 placeholder-gray-400"
                                required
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
                                value={formData.lastName}
                                onChange={handleChange}
                                className="input-modern w-full text-gray-800 placeholder-gray-400"
                                required
                            />
                        </div>

                        {/* Email */}
                        <div className="col-span-1 md:col-span-2">
                            <label htmlFor="email" className="block text-sm font-semibold text-white mb-2">
                                Email Address
                            </label>
                            <input
                                type="email"
                                name="email"
                                id="email"
                                placeholder="your.email@example.com"
                                value={formData.email}
                                onChange={handleChange}
                                className="input-modern w-full text-gray-800 placeholder-gray-400"
                                required
                            />
                        </div>

                        {/* Password */}
                        <div>
                            <label htmlFor="password" className="block text-sm font-semibold text-white mb-2">
                                Password
                            </label>
                            <input
                                type="password"
                                name="password"
                                id="password"
                                placeholder="Create a secure password"
                                value={formData.password}
                                onChange={handleChange}
                                className="input-modern w-full text-gray-800 placeholder-gray-400"
                                required
                            />
                        </div>

                        {/* Contact Number */}
                        <div>
                            <label htmlFor="contactNo" className="block text-sm font-semibold text-white mb-2">
                                Contact Number
                            </label>
                            <input
                                type="text"
                                name="contactNo"
                                id="contactNo"
                                placeholder="10-digit number"
                                value={formData.contactNo}
                                onChange={handleChange}
                                className="input-modern w-full text-gray-800 placeholder-gray-400"
                                pattern="\d{1,10}"
                                title="Contact No. must not exceed 10 digits"
                                required
                            />
                        </div>

                        {/* Joining Year */}
                        <div>
                            <label htmlFor="joiningYear" className="block text-sm font-semibold text-white mb-2">
                                Joining Year
                            </label>
                            <input
                                type="number"
                                name="joiningYear"
                                id="joiningYear"
                                placeholder="Year joined"
                                value={formData.joiningYear}
                                onChange={handleChange}
                                className="input-modern w-full text-gray-800 placeholder-gray-400"
                                required
                            />
                        </div>

                        {/* Passing Year */}
                        <div>
                            <label htmlFor="passingYear" className="block text-sm font-semibold text-white mb-2">
                                Passing/Graduation Year
                            </label>
                            <input
                                type="number"
                                name="passingYear"
                                id="passingYear"
                                placeholder="Year of graduation"
                                value={formData.passingYear}
                                onChange={handleChange}
                                className="input-modern w-full text-gray-800 placeholder-gray-400"
                                required
                            />
                        </div>

                        {/* Academic Information Section */}
                        <div className="col-span-1 md:col-span-2 mt-6">
                            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                                <span className="w-8 h-8 bg-purple-500/30 rounded-lg flex items-center justify-center text-sm">2</span>
                                Further Educational Qualifications
                            </h3>
                        </div>

                        {/* Degree */}
                        <div>
                            <label className="block text-sm font-semibold text-white mb-2">Degree</label>
                            <input
                                type="text"
                                value={formData.education[0]?.degree || ''}
                                onChange={(e) => handleEducationChange(0, 'degree', e.target.value)}
                                className="input-modern w-full text-gray-800 placeholder-gray-400"
                                placeholder="e.g., M.Tech, MBA"
                            />
                        </div>

                        {/* College Name */}
                        <div>
                            <label className="block text-sm font-semibold text-white mb-2">College/University Name</label>
                            <input
                                type="text"
                                value={formData.education[0]?.collegeName || ''}
                                onChange={(e) => handleEducationChange(0, 'collegeName', e.target.value)}
                                className="input-modern w-full text-gray-800 placeholder-gray-400"
                                placeholder="University name"
                            />
                        </div>

                        {/* Professional Information Section */}
                        <div className="col-span-1 md:col-span-2 mt-6">
                            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                                <span className="w-8 h-8 bg-purple-500/30 rounded-lg flex items-center justify-center text-sm">3</span>
                                Professional Information
                            </h3>
                        </div>

                        {/* Organization */}
                        <div>
                            <label className="block text-sm font-semibold text-white mb-2">
                                Organization
                            </label>
                            <select
                                value={formData.organizations[0]?.name || ''}
                                onChange={(e) => handleOrganizationChange(0, 'name', e.target.value)}
                                className="input-modern w-full text-gray-800 placeholder-gray-400"
                                required
                            >
                                <option value="">Select Organization</option>
                                {availableOrganizations.map((org) => (
                                    <option key={org.id} value={org.name}>
                                        {org.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Position */}
                        <div>
                            <label className="block text-sm font-semibold text-white mb-2">
                                Position
                            </label>
                            <input
                                type="text"
                                value={formData.organizations[0]?.position || ''}
                                onChange={(e) => handleOrganizationChange(0, 'position', e.target.value)}
                                className="input-modern w-full text-gray-800 placeholder-gray-400"
                                placeholder="e.g., Software Engineer"
                                required
                            />
                        </div>

                        {/* Joining Date */}
                        <div>
                            <label className="block text-sm font-semibold text-white mb-2">
                                Joining Date
                            </label>
                            <input
                                type="date"
                                value={formData.organizations[0]?.joiningDate || ''}
                                onChange={(e) => handleOrganizationChange(0, 'joiningDate', e.target.value)}
                                className="input-modern w-full text-gray-800"
                            />
                        </div>

                        {/* Leaving Date */}
                        <div>
                            <label className="block text-sm font-semibold text-white mb-2">
                                Leaving Date (Optional)
                            </label>
                            <input
                                type="date"
                                value={formData.organizations[0]?.leavingDate || ''}
                                onChange={(e) => handleOrganizationChange(0, 'leavingDate', e.target.value)}
                                className="input-modern w-full text-gray-800"
                            />
                        </div>

                        {/* Address */}
                        <div className="col-span-1 md:col-span-2">
                            <label htmlFor="address" className="block text-sm font-semibold text-white mb-2">
                                Permanent Address
                            </label>
                            <textarea
                                name="address"
                                id="address"
                                placeholder="Your complete address"
                                value={formData.address}
                                onChange={handleChange}
                                className="input-modern w-full text-gray-800 placeholder-gray-400 min-h-[100px]"
                                rows={3}
                                required
                            />
                        </div>

                        {/* Submit Button */}
                        <div className="col-span-1 md:col-span-2 mt-6">
                            <button
                                type="submit"
                                className="w-full py-4 px-6 rounded-xl font-bold text-lg transition-all duration-300 bg-white text-purple-600 hover-lift hover-glow shadow-lg"
                            >
                                Complete Registration
                            </button>

                            {/* Status Message */}
                            {statusMessage && (
                                <div className="mt-4 p-4 bg-white/10 backdrop-blur-md rounded-xl border border-white/20">
                                    <p className="text-white text-center font-medium">{statusMessage}</p>
                                </div>
                            )}
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default RegistrationForm;
