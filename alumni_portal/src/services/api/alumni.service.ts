/**
 * Alumni Service
 * Handles all alumni-related API calls
 */

import httpClient from './http-client';
import API_CONFIG from '../../config/api.config';
import {
    RegistrationFormData,
    RegistrationResponse,
    SearchFormData,
    SearchAlumniResponse,
    OrganizationData,
} from '../../features/alumni/types/alumni.types';

export const alumniService = {
    /**
     * Register a new alumni
     */
    register: async (formData: RegistrationFormData): Promise<RegistrationResponse> => {
        try {
            const response = await httpClient.post<RegistrationResponse>(
                API_CONFIG.ENDPOINTS.ALUMNI.REGISTER,
                formData
            );
            return response.data;
        } catch (error) {
            console.error('Registration failed', error);
            throw error;
        }
    },

    /**
     * Search for alumni
     */
    search: async (searchData: SearchFormData): Promise<SearchAlumniResponse> => {
        try {
            // Ensure passingYear is a number (0 if empty)
            const requestData = {
                firstName: searchData.firstName || '',
                lastName: searchData.lastName || '',
                passingYear: searchData.passingYear ? parseInt(searchData.passingYear as string, 10) : 0
            };

            const response = await httpClient.post<SearchAlumniResponse>(
                API_CONFIG.ENDPOINTS.ALUMNI.SEARCH,
                requestData
            );
            return response.data;
        } catch (error) {
            console.error('Search failed', error);
            throw error;
        }
    },


    /**
     * Get all organizations
     */
    getOrganizations: async (): Promise<OrganizationData[]> => {
        try {
            const response = await httpClient.get<OrganizationData[]>(
                '/organizations'
            );
            return response.data;
        } catch (error) {
            console.error('Failed to fetch organizations', error);
            throw error;
        }
    },
};

export default alumniService;
