import axios from 'axios';
import { getAuthToken } from '../utils/storage';
import { API_BASE_URL } from '../config/constants';
import { clearAuthData } from '../utils/storage';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

console.log('🌐 API Base URL:', API_BASE_URL);

// Request interceptor to add auth token
api.interceptors.request.use(
  async (config) => {
    console.log('📡 API Request:', config.method?.toUpperCase(), config.url);
    const token = await getAuthToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      console.log('🔑 Token attached to request');
    }
    return config;
  },
  (error) => {
    console.error('❌ Request interceptor error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    console.log('✅ API Response:', response.status, response.config.url);
    return response;
  },
  async (error) => {
    console.error('❌ API Response Error:', {
      url: error.config?.url,
      method: error.config?.method,
      status: error.response?.status,
      data: error.response?.data,
      message: error.message
    });

    if (error.response?.status === 401) {
      // Handle unauthorized - clear token and user data
      console.log('🔒 Token expired or invalid, clearing auth data');
      await clearAuthData();
      // Note: The UI state will be updated when the user tries to navigate
    }
    return Promise.reject(error);
  }
);

export default api;
