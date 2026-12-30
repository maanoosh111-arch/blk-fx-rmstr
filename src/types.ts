export type ProductCategory = 'Hot' | 'Cold' | 'Desserts';

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: ProductCategory;
  imageUrl: string;
  fallbackImageUrl?: string;
  ground: string;
  ink: string;
  tagline: string;
  note: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderRecord {
  orderNumber: string;
  customerName: string;
  phone: string;
  fulfillment: 'Pickup' | 'Delivery';
  notes: string;
  items: { name: string; quantity: number; price: number }[];
  total: number;
  createdAt: string;
}

export interface WhySlide {
  id: string;
  value: string;
  label: string;
  instead: string;
  line: string;
  ground: string;
  ink: string;
  productImage: string;
  productAlt: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}
