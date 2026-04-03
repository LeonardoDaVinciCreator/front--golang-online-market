import axios from 'axios';

const api = axios.create({ baseURL: 'http://localhost:8080/api' });

export const productService = {
  getAll: (params?: any) => api.get('/products', { params }),
};

export const cartService = {
  add: (userId: number, productId: number, quantity: number) => 
    api.post('/cart/add', { user_id: userId, product_id: productId, quantity }),
};

export default api;