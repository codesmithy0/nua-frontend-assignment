import { useState } from 'react';
import styles from './ProductGallery.module.scss';

interface ProductGalleryProps {
  images: string[];
  alt: string;
}

export default function ProductGallery({ images, alt }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className={styles.gallery}>
      <div className={styles.mainImage}>
        <img
          src={images[activeIndex]}
          alt={alt}
          className={styles.image}
        />
      </div>
      <div className={styles.thumbnails} role="tablist" aria-label="Product images">
        {images.map((img, index) => (
          <button
            key={index}
            className={`${styles.thumbnail} ${index === activeIndex ? styles.thumbnailActive : ''}`}
            onClick={() => setActiveIndex(index)}
            role="tab"
            aria-selected={index === activeIndex}
            aria-label={`View image ${index + 1}`}
          >
            <img src={img} alt="" className={styles.thumbImage} />
          </button>
        ))}
      </div>
    </div>
  );
}
