// src/services/api.js
import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 10000,
});

// Request interceptor to add token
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

// Response interceptor for error handling
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            // Handle unauthorized access
            localStorage.removeItem('token');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

// Equipment API
export const equipmentAPI = {
    getAll: () => api.get('/equipment'),
    getAvailable: () => api.get('/equipment?status=AVAILABLE'),
    getById: (id) => api.get(`/equipment/${id}`),
    create: (data) => api.post('/equipment', data),
    update: (id, data) => api.put(`/equipment/${id}`, data),
    delete: (id) => api.delete(`/equipment/${id}`),
    getByCategory: (category) => api.get(`/equipment?category=${category}`),
    getByStatus: (status) => api.get(`/equipment?status=${status}`),
};

// Rental API
export const rentalAPI = {
    create: (data) => api.post('/rentals', data),
    getUserRentals: (userId) => api.get(`/rentals?userId=${userId}`),
    getEquipmentRentals: (equipmentId) => api.get(`/rentals?equipmentId=${equipmentId}`),
    cancelRental: (rentalId) => api.patch(`/rentals/${rentalId}`, { status: 'CANCELLED' }),
    getAll: () => api.get('/rentals'),
};

// Maintenance API
export const maintenanceAPI = {
    getAll: () => api.get('/maintenance'),
    schedule: (data) => api.post('/maintenance', data),
    update: (id, data) => api.put(`/maintenance/${id}`, data),
    complete: (id) => api.patch(`/maintenance/${id}`, { status: 'COMPLETED' }),
    getByEquipment: (equipmentId) => api.get(`/maintenance?equipmentId=${equipmentId}`),
};

// Auth API
export const authAPI = {
    login: (credentials) => api.post('/auth/login', credentials),
    register: (userData) => api.post('/auth/register', userData),
    logout: () => api.post('/auth/logout'),
    getCurrentUser: () => api.get('/auth/me'),
};

export default api;