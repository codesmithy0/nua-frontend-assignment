export const API_BASE_URL = 'https://fakestoreapi.com';

export const CART_STORAGE_KEY = 'nua-cart';

/** Approximate USD → INR conversion for demo pricing */
export const USD_TO_INR = 83;

export const COLORS = [
  { color: 'Black', hex: '#1a1a1a' },
  { color: 'White', hex: '#f5f5f5' },
  { color: 'Navy', hex: '#1e3a5f' },
  { color: 'Red', hex: '#c0392b' },
  { color: 'Green', hex: '#2d6a4f' },
  { color: 'Beige', hex: '#d4c4a8' },
];

export const SIZES = ['XS', 'S', 'M', 'L', 'XL'];

export const BRAND_MAP: Record<string, string> = {
  "men's clothing": 'Urban Thread',
  "women's clothing": 'Luna Apparel',
  electronics: 'TechNova',
  jewelery: 'Glimmer Co.',
};

export const LOW_STOCK_THRESHOLD = 5;
