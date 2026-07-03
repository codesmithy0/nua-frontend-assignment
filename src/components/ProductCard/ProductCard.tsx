import { Link } from 'react-router-dom';
import type { Product } from '../../types';
import { getDefaultVariant, getEffectivePrice } from '../../data/productEnhancements';
import { formatPrice } from '../../data/formatPrice';
import { useCart } from '../../hooks/useCart';
import styles from './ProductCard.module.scss';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const price = getEffectivePrice(product);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const { color, size } = getDefaultVariant(product);
    addItem({
      productId: product.id,
      name: product.name,
      image: product.image,
      color,
      size,
      unitPrice: price,
      quantity: 1,
    });
  };

  return (
    <article className={styles.card}>
      <Link to={`/product/${product.id}`} className={styles.imageLink}>
        <div className={styles.imageWrapper}>
          <img
            src={product.image}
            alt={product.name}
            className={styles.image}
            loading="lazy"
          />
          {product.salePrice && (
            <span className={styles.saleBadge}>sale</span>
          )}
        </div>
      </Link>

      <div className={styles.content}>
        <p className={styles.brand}>{product.brand}</p>
        <Link to={`/product/${product.id}`} className={styles.nameLink}>
          <h3 className={styles.name}>{product.name}</h3>
        </Link>
        <div className={styles.priceRow}>
          <span className={styles.price}>{formatPrice(price)}</span>
          {product.salePrice && (
            <span className={styles.originalPrice}>
              {formatPrice(product.price)}
            </span>
          )}
        </div>
        <button className={styles.quickAdd} onClick={handleQuickAdd}>
          Quick Add to Cart
        </button>
      </div>
    </article>
  );
}
