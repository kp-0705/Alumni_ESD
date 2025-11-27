/**
 * Alumni Types
 * Type definitions for alumni-related functionality
 */

// API Response Types
export interface RegistrationResponse {
    message: string;
    success: boolean;
}

export interface SearchAlumniResponse {
    alumni: AlumniData[];
}

// Alumni Data Types
// Sub-types
export interface EducationData {
    degree: string;
    passingYear: string;
    joiningYear: string;
    collegeName: string;
    address: string;
}

export interface OrganizationData {
    id?: number;
    name: string;
    position?: string;
    joiningDate?: string;
    leavingDate?: string;
}

// Alumni Data Types
export interface AlumniData {
    id?: number;
    firstName: string;
    lastName: string;
    email: string;
    contactNo: string;
    address: string;
    joiningYear: string;
    passingYear: string;
    education: EducationData[];
    organizations: OrganizationData[];
}

// Form Data Types
export interface RegistrationFormData extends AlumniData {
    password: string;
}

export interface SearchFormData {
    passingYear: string;
    firstName: string;
    lastName: string;
}

// Component Props Types
export interface RegistrationFormProps {
    onRegistrationSuccess: () => void;
}

export interface RegistrationPageProps {
    formData: RegistrationFormData;
    handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
    handleSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
    statusMessage: string;
    handleEducationChange: (index: number, field: string, value: string) => void;
    addEducation: () => void;
    removeEducation: (index: number) => void;
    handleOrganizationChange: (index: number, field: string, value: string) => void;
    addOrganization: () => void;
    removeOrganization: (index: number) => void;
    availableOrganizations: OrganizationData[];
}

export interface SearchFormProps {
    onSearchSuccess: (email: string) => void;
}

export interface SearchPageProps {
    searchData: SearchFormData;
    handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    handleSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
    message: string;
    searchResults?: AlumniData[];
}
