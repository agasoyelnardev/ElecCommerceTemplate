export interface Review {
  id: string;
  userName: string;
  rating: number;
  date: string;
  comment: string;
}

export interface Spec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  description: string;
  rating: number;
  reviewsCount: number;
  image: string;
  gallery: string[];
  features: string[];
  specs: Spec[];
  stockStatus: 'In Stock' | 'Low Stock' | 'Out of Stock';
  isFeatured?: boolean;
  isNew?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type PageType = 'Home' | 'Shop' | 'Detail' | 'About' | 'Contact' | 'Login' | 'Register';

export interface CodeTemplate {
  fileName: string;
  language: string;
  description: string;
  code: string;
}
