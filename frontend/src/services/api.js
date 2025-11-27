import axios from 'axios';

const API_BASE_URL = 'http://localhost:3001/api/v1';

// Create axios instance
const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add token to requests if it exists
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

// Auth APIs
export const signup = (userData) => {
    return api.post('/user/signup', userData);
};

export const login = (credentials) => {
    return api.post('/user/login', credentials);
};

// Employee APIs
export const getAllEmployees = () => {
    return api.get('/emp/employees');
};

export const getEmployeeById = (id) => {
    return api.get(`/emp/employees/${id}`);
};

export const createEmployee = (formData) => {
    return api.post('/emp/employees', formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });
};

export const updateEmployee = (id, formData) => {
    return api.put(`/emp/employees/${id}`, formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });
};

export const deleteEmployee = (id) => {
    return api.delete(`/emp/employees?eid=${id}`);
};

export const searchEmployees = (department, position) => {
    let query = '';
    if (department) query += `?department=${department}`;
    if (position) query += `${department ? '&' : '?'}position=${position}`;
    return api.get(`/emp/employees/search${query}`);
};

export default api;