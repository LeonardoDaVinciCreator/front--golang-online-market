// src/types/index.ts

export interface User {
  id: number;
  login: string;
  full_name: string;
  email: string;
  image?: string;
  role_id?: number;
  created_at: string;
}

// Updated to match Go Backend struct exactly
export interface Product {
  id: number;
  name: string;
  type: string; // 'сыпучий' | 'желеобразный' etc.
  image?: string | null; // Backend sends null or string path
  price: number;
  category_id?: number | null; // Backend sends ID
  stock: number;
  created_at?: string; // If your backend returns it
}

// Helper interface for UI components that expect nested category
export interface ProductWithCategory extends Product {
  category?: { id: number; name: string };
}

export interface CartItem {
  id: number;
  product_id: number;
  product?: Product;
  quantity: number;
  subtotal: number;
}

export interface Cart {
  id: number;
  user_id: number;
  items: CartItem[];
  total: number;
}

export interface Order {
  id: number;
  user_id: number;
  delivery_address: string;
  order_status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  items: OrderItem[];
  total_amount: number;
  created_at: string;
}

export interface OrderItem {
  id: number;
  product_id: number;
  product_name: string;
  quantity: number;
  price_at_order: number;
  subtotal: number;
}

export interface OrderItemDetail {
  id: number;
  product_id: number;
  product_name: string;
  quantity: number;
  price_at_order: number;
}

export interface OrderWithItems extends Order {
  items: OrderItemDetail[];
}

export interface Transaction {
  id: number;
  order_id: number;
  payment_method: 'Card' | 'Cash';
  amount: number;
  status: 'pending' | 'completed' | 'failed';
  created_at: string;
}