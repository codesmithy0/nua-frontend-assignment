import { API_BASE_URL } from './constants';
import { enhanceProduct } from './productEnhancements';
import type { ApiProduct, Product } from '../types';

async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`API error: ${response.status} ${response.statusText}`);
  }
  return response.json() as Promise<T>;
}

export async function fetchProducts(): Promise<Product[]> {
  const data = await fetchJson<ApiProduct[]>(`${API_BASE_URL}/products`);
  return data.map(enhanceProduct);
}

export async function fetchProductById(id: number): Promise<Product> {
  const data = await fetchJson<ApiProduct>(`${API_BASE_URL}/products/${id}`);
  return enhanceProduct(data);
}

export function mockAddToCart(): Promise<void> {
  return new Promise((resolve, reject) => {
    const delay = 600 + Math.random() * 400;
    setTimeout(() => {
      if (Math.random() < 0.1) {
        reject(new Error('Unable to add item. Please try again.'));
      } else {
        resolve();
      }
    }, delay);
  });
}
