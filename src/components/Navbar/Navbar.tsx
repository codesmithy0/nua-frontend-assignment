import { Link } from 'react-router-dom';
import { useCart } from '../../hooks/useCart';
import styles from './Navbar.module.scss';

export default function Navbar() {
  const { itemCount, openCart } = useCart();

  return (
    <header className={styles.navbar}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          nua<span className={styles.dot}>.</span>
        </Link>

        <nav className={styles.nav}>
          <Link to="/" className={styles.navLink}>
            shop
          </Link>
          <button
            className={styles.cartButton}
            onClick={openCart}
            aria-label={`Open cart, ${itemCount} items`}
          >
            <svg
              className={styles.cartIcon}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <path d="M6 6h15l-1.5 9h-12z" />
              <path d="M6 6L5 3H2" />
              <circle cx="9" cy="20" r="1" />
              <circle cx="18" cy="20" r="1" />
            </svg>
            {itemCount > 0 && (
              <span className={styles.badge} aria-hidden="true">
                {itemCount > 99 ? '99+' : itemCount}
              </span>
            )}
          </button>
        </nav>
      </div>
    </header>
  );
}
