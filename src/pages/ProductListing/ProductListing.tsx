import { useProducts } from '../../hooks/useProducts';
import ProductCard from '../../components/ProductCard/ProductCard';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage';
import styles from './ProductListing.module.scss';

export default function ProductListing() {
  const { products, loading, error } = useProducts();

  if (loading) {
    return <LoadingSpinner message="Opening the catalogue…" />;
  }

  if (error) {
    return (
      <ErrorMessage
        message={error}
        onRetry={() => window.location.reload()}
      />
    );
  }

  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>a small edit</p>
          <h1 className={styles.title}>The collection</h1>
          <hr className={styles.rule} />
          <p className={styles.subtitle}>20 pieces</p>
        </div>
      </header>

      <div className={styles.container}>
        <div className={styles.grid}>
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
