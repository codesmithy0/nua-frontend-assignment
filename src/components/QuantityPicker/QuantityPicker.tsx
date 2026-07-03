import styles from './QuantityPicker.module.scss';

interface QuantityPickerProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  size?: 'small' | 'medium';
  disabled?: boolean;
}

export default function QuantityPicker({
  value,
  onChange,
  min = 1,
  max,
  size = 'medium',
  disabled = false,
}: QuantityPickerProps) {
  const handleDecrease = () => {
    if (value > min) onChange(value - 1);
  };

  const handleIncrease = () => {
    if (max === undefined || value < max) onChange(value + 1);
  };

  return (
    <div
      className={`${styles.picker} ${size === 'small' ? styles.small : ''}`}
    >
      <button
        className={styles.button}
        onClick={handleDecrease}
        disabled={disabled || value <= min}
        aria-label="Decrease quantity"
      >
        −
      </button>
      <span className={styles.value} aria-live="polite">
        {value}
      </span>
      <button
        className={styles.button}
        onClick={handleIncrease}
        disabled={disabled || (max !== undefined && value >= max)}
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
}
