import type { ColorVariant, SizeVariant, StockStatus } from '../../types';
import { getStockStatus } from '../../data/productEnhancements';
import styles from './VariantSelector.module.scss';

interface VariantSelectorProps {
  colors: ColorVariant[];
  sizes: SizeVariant[];
  selectedColor: string;
  selectedSize: string;
  onColorChange: (color: string) => void;
  onSizeChange: (size: string) => void;
}

export default function VariantSelector({
  colors,
  sizes,
  selectedColor,
  selectedSize,
  onColorChange,
  onSizeChange,
}: VariantSelectorProps) {
  return (
    <div className={styles.selector}>
      <div className={styles.group}>
        <span className={styles.label}>Color: {selectedColor}</span>
        <div className={styles.colorSwatches} role="radiogroup" aria-label="Color">
          {colors.map((c) => (
            <button
              key={c.color}
              className={`${styles.swatch} ${selectedColor === c.color ? styles.swatchActive : ''}`}
              style={{ backgroundColor: c.hex }}
              onClick={() => onColorChange(c.color)}
              role="radio"
              aria-checked={selectedColor === c.color}
              aria-label={c.color}
              title={c.color}
            />
          ))}
        </div>
      </div>

      <div className={styles.group}>
        <span className={styles.label}>Size</span>
        <div className={styles.sizeButtons} role="radiogroup" aria-label="Size">
          {sizes.map((s) => {
            const status = getStockStatus(s.stock);
            const isSelected = selectedSize === s.size;
            return (
              <button
                key={s.size}
                className={[
                  styles.sizeButton,
                  isSelected ? styles.sizeActive : '',
                  status === 'sold-out' ? styles.sizeSoldOut : '',
                  status === 'low-stock' ? styles.sizeLowStock : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                onClick={() => status !== 'sold-out' && onSizeChange(s.size)}
                disabled={status === 'sold-out'}
                role="radio"
                aria-checked={isSelected}
                aria-label={`Size ${s.size}${status === 'sold-out' ? ', sold out' : status === 'low-stock' ? ', low stock' : ''}`}
              >
                {s.size}
                {status === 'low-stock' && (
                  <span className={styles.lowStockLabel}>Low</span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function getSelectedSizeStock(
  sizes: SizeVariant[],
  selectedSize: string,
): { stock: number; status: StockStatus } {
  const size = sizes.find((s) => s.size === selectedSize);
  const stock = size?.stock ?? 0;
  return { stock, status: getStockStatus(stock) };
}
