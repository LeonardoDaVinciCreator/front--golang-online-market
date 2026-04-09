import axios from 'axios';
import { User } from '../types';

// Create axios instance with base URL and cookie support
const api = axios.create({
  baseURL: 'http://localhost:8081', // Match your Go port
  withCredentials: true, // IMPORTANT: Sends cookies to backend
});

export const authService = {
  login: async (login: string, password: string) => {
    const response = await api.post<User>('/users/login', { login, password });
    return response;
  },
  register: async (login: string, fullName: string, email: string, password: string) => {
    const response = await api.post<User>('/users/register', { 
      login, 
      full_name: fullName, 
      email, 
      password 
    });
    return response;
  },
  getCurrentUser: async () => {
    return null; 
  }
};

export const userService = {
  getAll: () => api.get<User[]>('/users'),
};

export const adminService = {
  getUsers: () => api.get<User[]>('/users'),
  getAllOrders: () => api.get<any[]>('/orders'), 
  getUserCart: (userId: number) => api.get(`/users/${userId}/cart`),
  deleteUser: (id: number) => api.delete(`/users/${id}`),
};

export default api;