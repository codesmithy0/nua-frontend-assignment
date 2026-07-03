import { USD_TO_INR } from './constants';

export function usdToInr(usd: number): number {
  return Math.round(usd * USD_TO_INR);
}

export function formatPrice(amountInr: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amountInr);
}
