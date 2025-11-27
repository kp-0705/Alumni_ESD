/**
 * Registration Form Component
 * Handles registration business logic and state management
 */

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { RegistrationFormData, OrganizationData } from '../types/alumni.types';
import alumniService from '../../../services/api/alumni.service';
import RegistrationPage from '../pages/RegistrationPage';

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

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>): void => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleEducationChange = (index: number, field: string, value: string) => {
        const newEducation = [...formData.education];
        newEducation[index] = { ...newEducation[index], [field]: value };
        setFormData({ ...formData, education: newEducation });
    };

    const addEducation = () => {
        setFormData({
            ...formData,
            education: [
                ...formData.education,
                { degree: '', passingYear: '', joiningYear: '', collegeName: '', address: '' },
            ],
        });
    };

    const removeEducation = (index: number) => {
        const newEducation = formData.education.filter((_, i) => i !== index);
        setFormData({ ...formData, education: newEducation });
    };

    const handleOrganizationChange = (index: number, field: string, value: string) => {
        const newOrganizations = [...formData.organizations];
        newOrganizations[index] = { ...newOrganizations[index], [field]: value };
        setFormData({ ...formData, organizations: newOrganizations });
    };

    const addOrganization = () => {
        setFormData({
            ...formData,
            organizations: [
                ...formData.organizations,
                { name: '', position: '', joiningDate: '', leavingDate: '' },
            ],
        });
    };

    const removeOrganization = (index: number) => {
        const newOrganizations = formData.organizations.filter((_, i) => i !== index);
        setFormData({ ...formData, organizations: newOrganizations });
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
        e.preventDefault();

        // Add validation logic for lists if needed

        try {
            await alumniService.register(formData);
            setStatusMessage('Registration successful! Redirecting to login...');
            setTimeout(() => navigate('/login'), 2000);
        } catch (error) {
            console.error('Registration failed', error);
            setStatusMessage('Registration failed. Please try again.');
        }
    };

    const [availableOrganizations, setAvailableOrganizations] = useState<OrganizationData[]>([]);

    useEffect(() => {
        const fetchOrganizations = async () => {
            const orgs = await alumniService.getOrganizations();
            setAvailableOrganizations(orgs);
        };
        fetchOrganizations();
    }, []);

    return (
        <RegistrationPage
            formData={formData}
            handleChange={handleChange}
            handleSubmit={handleSubmit}
            statusMessage={statusMessage}
            handleEducationChange={handleEducationChange}
            addEducation={addEducation}
            removeEducation={removeEducation}
            handleOrganizationChange={handleOrganizationChange}
            addOrganization={addOrganization}
            removeOrganization={removeOrganization}
            availableOrganizations={availableOrganizations}
        />
    );
};

export default RegistrationForm;
