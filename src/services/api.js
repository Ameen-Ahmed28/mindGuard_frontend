/**
 * API service for communicating with the backend.
 */

import axios from 'axios';

// Get API URL from environment or use relative path
// In development: Vite proxy handles /api -> localhost:8000
// In production (separate deploy): VITE_API_URL should be set to backend URL
// In production (combined deploy): Leave empty, same origin
const API_BASE_URL = import.meta.env.VITE_API_URL 
  ? `${import.meta.env.VITE_API_URL}/api`
  : '/api';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - add auth token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle common errors
    if (error.response) {
      // Server responded with error status
      const message = error.response.data?.detail || 'An error occurred';
      console.error('API Error:', message);
      
      // Handle 401 Unauthorized - clear token and redirect to login
      if (error.response.status === 401) {
        localStorage.removeItem('token');
        localStorage.removeItem('mental_health_user');
        window.location.href = '/login';
      }
    } else if (error.request) {
      // Request was made but no response received
      console.error('Network Error:', 'Unable to connect to server');
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authApi = {
  signup: async (name, email, password) => {
    const response = await api.post('/signup', { name, email, password });
    return response.data;
  },
  
  login: async (email, password) => {
    const response = await api.post('/login', { email, password });
    return response.data;
  },
  
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('mental_health_user');
  },
};

// User API
export const userApi = {
  create: async (name) => {
    const response = await api.post('/create-user', { name });
    return response.data;
  },
  
  get: async (userId) => {
    const response = await api.get(`/user/${userId}`);
    return response.data;
  },
};

// PHQ-9 API
export const phq9Api = {
  getQuestions: async () => {
    const response = await api.get('/phq9-questions');
    return response.data;
  },
};

// Assessment API
export const assessmentApi = {
  submit: async (data) => {
    const response = await api.post('/submit-assessment', data);
    return response.data;
  },
  
  getHistory: async (userId) => {
    const response = await api.get(`/user/${userId}/history`);
    return response.data;
  },
};

// Voice API
export const voiceApi = {
  analyze: async (audioBlob) => {
    const formData = new FormData();
    formData.append('audio', audioBlob, 'recording.webm');
    
    const response = await api.post('/analyze-audio', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },
};

// Rating API
export const ratingApi = {
  submit: async (data) => {
    const response = await api.post('/submit-rating', data);
    return response.data;
  },
  
  getAverage: async () => {
    const response = await api.get('/analytics/average-rating');
    return response.data;
  },
};

// Health API
export const healthApi = {
  check: async () => {
    const response = await api.get('/health');
    return response.data;
  },
};

export default api;
