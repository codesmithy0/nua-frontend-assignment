import { useEffect } from 'react';
import { useCart } from '../../hooks/useCart';
import { formatPrice } from '../../data/formatPrice';
import QuantityPicker from '../QuantityPicker/QuantityPicker';
import styles from './CartDrawer.module.scss';

export default function CartDrawer() {
  const { items, isOpen, subtotal, closeCart, updateQuantity, removeItem } =
    useCart();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCart();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleEscape);
    }
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isOpen, closeCart]);

  return (
    <>
      <div
        className={`${styles.overlay} ${isOpen ? styles.overlayVisible : ''}`}
        onClick={closeCart}
        aria-hidden="true"
      />
      <aside
        className={`${styles.drawer} ${isOpen ? styles.drawerOpen : ''}`}
        role="dialog"
        aria-label="Shopping bag"
        aria-modal="true"
      >
        <header className={styles.header}>
          <h2 className={styles.title}>Your bag</h2>
          <button
            className={styles.closeButton}
            onClick={closeCart}
            aria-label="Close bag"
          >
            Close
          </button>
        </header>

        <div className={styles.body}>
          {items.length === 0 ? (
            <div className={styles.empty}>
              <p className={styles.emptyText}>Nothing here yet.</p>
              <button className={styles.shopLink} onClick={closeCart}>
                Continue shopping
              </button>
            </div>
          ) : (
            <ul className={styles.itemList}>
              {items.map((item) => (
                <li key={item.key} className={styles.item}>
                  <img
                    src={item.image}
                    alt={item.name}
                    className={styles.itemImage}
                  />
                  <div className={styles.itemDetails}>
                    <h3 className={styles.itemName}>{item.name}</h3>
                    <p className={styles.itemVariant}>
                      {item.color}, size {item.size}
                    </p>
                    <p className={styles.itemPrice}>
                      {formatPrice(item.unitPrice)}
                    </p>
                    <div className={styles.itemActions}>
                      <QuantityPicker
                        value={item.quantity}
                        onChange={(qty) => updateQuantity(item.key, qty)}
                        min={0}
                        size="small"
                      />
                      <button
                        className={styles.removeButton}
                        onClick={() => removeItem(item.key)}
                        aria-label={`Remove ${item.name}`}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <footer className={styles.footer}>
            <div className={styles.summaryRow}>
              <span>Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className={`${styles.summaryRow} ${styles.grandTotal}`}>
              <span>Total</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <p className={styles.shippingNote}>Shipping calculated at checkout</p>
            <button className={styles.checkoutButton}>Proceed to checkout</button>
          </footer>
        )}
      </aside>
    </>
  );
}
