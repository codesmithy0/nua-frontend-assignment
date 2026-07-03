import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import VariantSelector, {
  getSelectedSizeStock,
} from '../src/components/VariantSelector/VariantSelector';
import QuantityPicker from '../src/components/QuantityPicker/QuantityPicker';
import type { ColorVariant, SizeVariant } from '../src/types';

const colors: ColorVariant[] = [
  { color: 'Black', hex: '#1a1a1a', images: ['/img1.jpg'] },
  { color: 'Red', hex: '#c0392b', images: ['/img2.jpg'] },
];

const sizes: SizeVariant[] = [
  { size: 'S', stock: 10 },
  { size: 'M', stock: 3 },
  { size: 'L', stock: 0 },
];

describe('VariantSelector', () => {
  it('renders sold-out sizes as disabled', () => {
    render(
      <VariantSelector
        colors={colors}
        sizes={sizes}
        selectedColor="Black"
        selectedSize="S"
        onColorChange={vi.fn()}
        onSizeChange={vi.fn()}
      />,
    );

    const soldOutButton = screen.getByRole('radio', { name: /Size L, sold out/i });
    expect(soldOutButton).toBeDisabled();
  });

  it('does not call onSizeChange for sold-out sizes', async () => {
    const user = userEvent.setup();
    const onSizeChange = vi.fn();

    render(
      <VariantSelector
        colors={colors}
        sizes={sizes}
        selectedColor="Black"
        selectedSize="S"
        onColorChange={vi.fn()}
        onSizeChange={onSizeChange}
      />,
    );

    const soldOutButton = screen.getByRole('radio', { name: /Size L, sold out/i });
    await user.click(soldOutButton);
    expect(onSizeChange).not.toHaveBeenCalled();
  });

  it('shows low stock label for sizes with limited inventory', () => {
    render(
      <VariantSelector
        colors={colors}
        sizes={sizes}
        selectedColor="Black"
        selectedSize="S"
        onColorChange={vi.fn()}
        onSizeChange={vi.fn()}
      />,
    );

    expect(screen.getByRole('radio', { name: /Size M, low stock/i })).toBeInTheDocument();
  });

  it('calls onColorChange when a swatch is clicked', async () => {
    const user = userEvent.setup();
    const onColorChange = vi.fn();

    render(
      <VariantSelector
        colors={colors}
        sizes={sizes}
        selectedColor="Black"
        selectedSize="S"
        onColorChange={onColorChange}
        onSizeChange={vi.fn()}
      />,
    );

    await user.click(screen.getByRole('radio', { name: 'Red' }));
    expect(onColorChange).toHaveBeenCalledWith('Red');
  });
});

describe('getSelectedSizeStock', () => {
  it('returns sold-out status for zero stock', () => {
    const result = getSelectedSizeStock(sizes, 'L');
    expect(result.status).toBe('sold-out');
    expect(result.stock).toBe(0);
  });

  it('returns low-stock status for stock <= 5', () => {
    const result = getSelectedSizeStock(sizes, 'M');
    expect(result.status).toBe('low-stock');
    expect(result.stock).toBe(3);
  });
});

describe('QuantityPicker', () => {
  it('respects max quantity cap', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(
      <QuantityPicker value={3} onChange={onChange} max={3} />,
    );

    const increaseButton = screen.getByRole('button', { name: /Increase quantity/i });
    expect(increaseButton).toBeDisabled();

    await user.click(increaseButton);
    expect(onChange).not.toHaveBeenCalled();
  });

  it('decreases quantity when above minimum', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(
      <QuantityPicker value={2} onChange={onChange} min={1} />,
    );

    await user.click(screen.getByRole('button', { name: /Decrease quantity/i }));
    expect(onChange).toHaveBeenCalledWith(1);
  });
});
