export interface ApiProduct {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: { rate: number; count: number };
}

export type StockStatus = 'available' | 'low-stock' | 'sold-out';

export interface SizeVariant {
  size: string;
  stock: number;
}

export interface ColorVariant {
  color: string;
  hex: string;
  images: string[];
}

export interface Product {
  id: number;
  name: string;
  brand: string;
  price: number;
  salePrice?: number;
  description: string;
  category: string;
  image: string;
  colors: ColorVariant[];
  sizes: SizeVariant[];
  rating: { rate: number; count: number };
}

export interface CartItem {
  key: string;
  productId: number;
  name: string;
  image: string;
  color: string;
  size: string;
  unitPrice: number;
  quantity: number;
}

export interface CartState {
  items: CartItem[];
  isOpen: boolean;
}

export type CartAction =
  | { type: 'ADD_ITEM'; payload: Omit<CartItem, 'key'> }
  | { type: 'UPDATE_QUANTITY'; payload: { key: string; quantity: number } }
  | { type: 'REMOVE_ITEM'; payload: { key: string } }
  | { type: 'OPEN_CART' }
  | { type: 'CLOSE_CART' }
  | { type: 'HYDRATE'; payload: CartItem[] };
