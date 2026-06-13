import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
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

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth APIs
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getProfile: () => api.get('/auth/profile'),
  updateProfile: (data) => api.put('/auth/profile', data),
  changePassword: (data) => api.put('/auth/change-password', data)
};

// Subject APIs
export const subjectAPI = {
  getAll: () => api.get('/subjects'),
  getOne: (id) => api.get(`/subjects/${id}`),
  create: (data) => api.post('/subjects', data),
  update: (id, data) => api.put(`/subjects/${id}`, data),
  delete: (id) => api.delete(`/subjects/${id}`)
};

// Task APIs
export const taskAPI = {
  getAll: (params) => api.get('/tasks', { params }),
  getOne: (id) => api.get(`/tasks/${id}`),
  create: (data) => api.post('/tasks', data),
  update: (id, data) => api.put(`/tasks/${id}`, data),
  delete: (id) => api.delete(`/tasks/${id}`),
  completeSubtask: (id, subtaskIndex) => api.put(`/tasks/${id}/subtask`, { subtaskIndex })
};

// Session APIs
export const sessionAPI = {
  getAll: (params) => api.get('/sessions', { params }),
  getStats: () => api.get('/sessions/stats'),
  create: (data) => api.post('/sessions', data),
  complete: (id) => api.put(`/sessions/${id}`),
  delete: (id) => api.delete(`/sessions/${id}`)
};

// Expense APIs
export const expenseAPI = {
  getAll: (params) => api.get('/expenses', { params }),
  getStats: () => api.get('/expenses/stats'),
  create: (data) => api.post('/expenses', data),
  update: (id, data) => api.put(`/expenses/${id}`, data),
  delete: (id) => api.delete(`/expenses/${id}`)
};

// Tip APIs
export const tipAPI = {
  getAll: (params) => api.get('/tips', { params }),
  create: (data) => api.post('/tips', data),
  update: (id, data) => api.put(`/tips/${id}`, data),
  delete: (id) => api.delete(`/tips/${id}`)
};

// AI APIs
export const aiAPI = {
  getRecommendations: () => api.get('/ai'),
  getAll: () => api.get('/ai/all'),
  markAsRead: (id) => api.put(`/ai/${id}/read`)
};

// Admin APIs
export const adminAPI = {
  getUsers: (params) => api.get('/admin', { params }),
  getUser: (id) => api.get(`/admin/${id}`),
  toggleStatus: (id) => api.put(`/admin/${id}`),
  deleteUser: (id) => api.delete(`/admin/${id}`)
};

export default api;
