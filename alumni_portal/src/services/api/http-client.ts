/**
 * HTTP Client
 * Configured axios instance with interceptors and base configuration
 */

import axios, { AxiosInstance, AxiosRequestConfig } from 'axios';
import API_CONFIG from '../../config/api.config';

class HttpClient {
    private instance: AxiosInstance;

    constructor() {
        this.instance = axios.create({
            baseURL: API_CONFIG.BASE_URL,
            timeout: API_CONFIG.TIMEOUT,
            withCredentials: true, // Include cookies in requests for OAuth2
            headers: {
                'Content-Type': 'application/json',
            },
        });

        this.setupInterceptors();
    }

    private setupInterceptors(): void {
        // Request interceptor for logging or other purposes
        this.instance.interceptors.request.use(
            (config) => {
                // Cookies are automatically sent due to withCredentials: true
                return config;
            },
            (error) => {
                return Promise.reject(error);
            }
        );

        // Response interceptor
        this.instance.interceptors.response.use(
            (response) => response,
            (error) => {
                // Handle common errors here
                if (error.response?.status === 401) {
                    // Unauthorized - redirect to login
                    window.location.href = '/login';
                }
                return Promise.reject(error);
            }
        );
    }

    public get<T>(url: string, config?: AxiosRequestConfig) {
        return this.instance.get<T>(url, config);
    }

    public post<T>(url: string, data?: any, config?: AxiosRequestConfig) {
        return this.instance.post<T>(url, data, config);
    }

    public put<T>(url: string, data?: any, config?: AxiosRequestConfig) {
        return this.instance.put<T>(url, data, config);
    }

    public delete<T>(url: string, config?: AxiosRequestConfig) {
        return this.instance.delete<T>(url, config);
    }
}

export const httpClient = new HttpClient();
export default httpClient;
