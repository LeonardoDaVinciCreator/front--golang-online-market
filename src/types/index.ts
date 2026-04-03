export interface User {
    id: number;
    login: string;
    full_name: string;
    email: string;
    image?: string;
    role_id?: number;
    created_at: string;
  }
  
  export interface Product {
    id: number;
    name: string;
    type: string;
    image?: string;
    price: number;
    category?: { id: number; name: string };
    stock: number;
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
  
  export interface Transaction {
    id: number;
    order_id: number;
    payment_method: 'Card' | 'Cash';
    amount: number;
    status: 'pending' | 'completed' | 'failed';
    created_at: string;
  }