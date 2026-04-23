// src/services/api.ts
import axios from 'axios';
import { User, Product } from '../types';

const api = axios.create({
  baseURL: '/api',
  withCredentials: true,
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

export const productService = {
  getAll: () => api.get<Product[]>('/products'),
  getById: (id: number) => api.get<Product>(`/products/${id}`),
  create: (product: Omit<Product, 'id'>) => api.post<Product>('/products', product),
  delete: (id: number) => api.delete(`/products/${id}`),
};

export const userService = {
  getAll: () => api.get<User[]>('/users'),
};

export const adminService = {
  getUsers: () => api.get<User[]>('/users'),
  getAllOrders: () => api.get<any[]>('/orders'), 
  getUserCart: (userId: number) => api.get(`/users/${userId}/cart`),
  deleteUser: (id: number) => api.delete(`/users/${id}`),
  getUserOrders: (userId: number) => api.get(`/orders?user_id=${userId}`),
};

export const cartService = {
  // Получить корзину текущего пользователя
  get: () => api.get('/cart'),

  addItem: (productId: number, quantity: number = 1) => 
    api.post('/cart/items', { product_id: productId, quantity }),

  updateItem: (itemId: number, quantity: number) => 
    api.put(`/cart/items/${itemId}`, { quantity }),

  removeItem: (itemId: number) => 
    api.delete(`/cart/items/${itemId}`),

  clear: () => api.delete('/cart'),
};

export const orderService = {
  create: (data: { delivery_address: string; payment_method: string }) =>
    api.post('/orders', data),
  getUserOrders: () => api.get<OrderWithItems[]>('/orders'),
};

export default api;