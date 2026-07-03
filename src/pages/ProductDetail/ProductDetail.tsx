import { useState, useEffect, useCallback } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { useProductDetail } from '../../hooks/useProductDetail';
import { useCart } from '../../hooks/useCart';
import { mockAddToCart } from '../../data/api';
import {
  getDefaultVariant,
  getEffectivePrice,
} from '../../data/productEnhancements';
import { formatPrice } from '../../data/formatPrice';
import ProductGallery from '../../components/ProductGallery/ProductGallery';
import VariantSelector, {
  getSelectedSizeStock,
} from '../../components/VariantSelector/VariantSelector';
import QuantityPicker from '../../components/QuantityPicker/QuantityPicker';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage';
import styles from './ProductDetail.module.scss';

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const productId = Number(id);
  const { product, loading, error } = useProductDetail(productId);
  const { addItem } = useCart();
  const [searchParams, setSearchParams] = useSearchParams();

  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);
  const [addError, setAddError] = useState<string | null>(null);

  const selectedColor =
    searchParams.get('color') ?? product?.colors[0]?.color ?? '';
  const selectedSize =
    searchParams.get('size') ?? product?.sizes.find((s) => s.stock > 0)?.size ?? '';

  useEffect(() => {
    if (product && !searchParams.get('color') && !searchParams.get('size')) {
      const defaults = getDefaultVariant(product);
      setSearchParams(defaults, { replace: true });
    }
  }, [product, searchParams, setSearchParams]);

  useEffect(() => {
    setQuantity(1);
    setAddError(null);
  }, [selectedColor, selectedSize]);

  const updateVariant = useCallback(
    (color: string, size: string) => {
      setSearchParams({ color, size }, { replace: true });
    },
    [setSearchParams],
  );

  const handleColorChange = (color: string) => {
    updateVariant(color, selectedSize);
  };

  const handleSizeChange = (size: string) => {
    updateVariant(selectedColor, size);
  };

  if (loading) {
    return <LoadingSpinner message="One moment…" />;
  }

  if (error || !product) {
    return (
      <ErrorMessage
        message={error ?? 'Product not found'}
        onRetry={() => window.location.reload()}
      />
    );
  }

  const activeColor = product.colors.find((c) => c.color === selectedColor);
  const images = activeColor?.images ?? [product.image];
  const price = getEffectivePrice(product);
  const { stock, status } = getSelectedSizeStock(product.sizes, selectedSize);
  const isSoldOut = status === 'sold-out';

  const handleAddToCart = async () => {
    setAdding(true);
    setAddError(null);
    try {
      await mockAddToCart();
      addItem({
        productId: product.id,
        name: product.name,
        image: product.image,
        color: selectedColor,
        size: selectedSize,
        unitPrice: price,
        quantity,
      });
    } catch (err) {
      setAddError(err instanceof Error ? err.message : 'Failed to add item');
    } finally {
      setAdding(false);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.layout}>
          <div className={styles.galleryCol}>
            <ProductGallery images={images} alt={product.name} />
          </div>

          <div className={styles.infoCol}>
            <p className={styles.brand}>{product.brand}</p>
            <h1 className={styles.name}>{product.name}</h1>

            <div className={styles.priceRow}>
              <span className={styles.price}>{formatPrice(price)}</span>
              {product.salePrice && (
                <span className={styles.originalPrice}>
                  {formatPrice(product.price)}
                </span>
              )}
            </div>

            <p className={styles.description}>{product.description}</p>

            <VariantSelector
              colors={product.colors}
              sizes={product.sizes}
              selectedColor={selectedColor}
              selectedSize={selectedSize}
              onColorChange={handleColorChange}
              onSizeChange={handleSizeChange}
            />

            {status === 'low-stock' && (
              <p className={styles.stockWarning}>
                Only {stock} left — order soon
              </p>
            )}

            {isSoldOut && (
              <p className={styles.soldOutMessage}>Sold out in this size</p>
            )}

            <div className={styles.purchaseRow}>
              <QuantityPicker
                value={quantity}
                onChange={setQuantity}
                max={stock > 0 ? stock : undefined}
                disabled={isSoldOut}
              />
              <button
                className={styles.addButton}
                onClick={handleAddToCart}
                disabled={isSoldOut || adding}
              >
                {adding ? 'Adding…' : 'Add to Cart'}
              </button>
            </div>

            {addError && (
              <p className={styles.addError} role="alert">
                {addError}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
