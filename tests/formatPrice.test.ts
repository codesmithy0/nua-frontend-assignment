import { describe, it, expect } from 'vitest';
import { formatPrice, usdToInr } from '../src/data/formatPrice';

describe('formatPrice', () => {
  it('formats amounts in Indian rupees', () => {
    expect(formatPrice(1499)).toMatch(/₹/);
    expect(formatPrice(1499)).toMatch(/1,499/);
  });

  it('converts USD to INR', () => {
    expect(usdToInr(10)).toBe(830);
  });
});
