import type { Timestamp } from 'firebase/firestore';

export type Product = {
  id: string;
  name: string;
  description: string;
  baseCost: number;
  desiredProfit: number;
  price: number;
  salePrice?: number;
  imageUrls: string[];
  videoUrl?: string;
  category: string;
  subCategory: string;
  stock: number;
  status: 'active' | 'paused';
  hotOfferUntil?: string | Timestamp; // Allow both for flexibility
};

export type CartItem = Product & {
  quantity: number;
};

export type Order = {
  id: string;
  userId: string;
  customerName: string;
  orderDate: string;
  totalAmount: number;
  status: 'Procesando' | 'Enviado' | 'Entregado' | 'Cancelado';
  items: CartItem[];
};

export type Store = {
  id: string;
  name: string;
  address: string;
  city: string;
  zip: string;
  phone: string;
  hours: string;
};

export type Spot = {
  id: string;
  name: string;
  description: string;
  address: string;
  imageUrl: string;
};

export type SkateEvent = {
  id: string;
  name: string;
  description: string;
  address: string;
  date: string;
  imageUrl: string;
};
