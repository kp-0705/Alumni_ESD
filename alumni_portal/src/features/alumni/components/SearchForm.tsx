/**
 * Search Form Component
 * Handles alumni search business logic and state management with results display
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AxiosError } from 'axios';
import { alumniService } from '../../../services';
import { SearchFormData, AlumniData } from '../types/alumni.types';
import SearchPage from '../pages/SearchPage';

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
        <SearchPage
            searchData={searchData}
            handleChange={handleChange}
            handleSubmit={handleSubmit}
            message={message}
            searchResults={searchResults}
        />
    );
};

export default SearchForm;
