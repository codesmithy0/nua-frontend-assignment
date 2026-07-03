import { COLORS, SIZES, BRAND_MAP } from './constants';
import { usdToInr } from './formatPrice';
import type { ApiProduct, Product, SizeVariant, StockStatus } from '../types';

function getStockForSize(productId: number, sizeIndex: number): number {
  const seed = productId * 7 + sizeIndex * 13;
  const stocks = [0, 2, 4, 8, 15, 20];
  return stocks[seed % stocks.length];
}

export function getStockStatus(stock: number): StockStatus {
  if (stock === 0) return 'sold-out';
  if (stock <= 5) return 'low-stock';
  return 'available';
}

export function enhanceProduct(apiProduct: ApiProduct): Product {
  const colorCount = 2 + (apiProduct.id % 3);
  const selectedColors = COLORS.slice(0, colorCount).map((c, i) => ({
    ...c,
    images: [
      apiProduct.image,
      `https://picsum.photos/seed/${apiProduct.id}-${i}-1/600/600`,
      `https://picsum.photos/seed/${apiProduct.id}-${i}-2/600/600`,
      `https://picsum.photos/seed/${apiProduct.id}-${i}-3/600/600`,
    ],
  }));

  const sizes: SizeVariant[] = SIZES.map((size, i) => ({
    size,
    stock: getStockForSize(apiProduct.id, i),
  }));

  const hasSale = apiProduct.id % 3 === 0;
  const priceInr = usdToInr(apiProduct.price);
  const salePrice = hasSale ? Math.round(priceInr * 0.75) : undefined;

  return {
    id: apiProduct.id,
    name: apiProduct.title,
    brand: BRAND_MAP[apiProduct.category] ?? 'Nua Basics',
    price: priceInr,
    salePrice,
    description: apiProduct.description,
    category: apiProduct.category,
    image: apiProduct.image,
    colors: selectedColors,
    sizes,
    rating: apiProduct.rating,
  };
}

export function getDefaultVariant(product: Product): { color: string; size: string } {
  const color = product.colors[0]?.color ?? 'Black';
  const availableSize =
    product.sizes.find((s) => s.stock > 0)?.size ?? product.sizes[0]?.size ?? 'M';
  return { color, size: availableSize };
}

export function getEffectivePrice(product: Product): number {
  return product.salePrice ?? product.price;
}
