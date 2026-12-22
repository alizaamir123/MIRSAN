export type ProductCategory = 'trousers' | 'dress-pants';

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  color: string;
  price: number;
  compareAtPrice?: number | null;
  description: string;
  sizes: string[];
  images: string[];
  inStock: boolean;
  featured: boolean;
  createdAt: string;
}

export interface OrderItem {
  productId: string;
  name: string;
  color: string;
  size: string;
  price: number;
  quantity: number;
  image: string;
}

export interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: string;
  city: string;
  items: OrderItem[];
  totalAmount: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  createdAt: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: 'new' | 'read' | 'replied';
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: 'user' | 'admin';
  createdAt: string;
}

export interface CartEvent {
  id: string;
  productId: string;
  productName: string;
  color: string;
  size: string;
  price: number;
  quantity: number;
  createdAt: string;
}
