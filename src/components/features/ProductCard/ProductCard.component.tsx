import React from 'react';
import Link from 'next/link';
import { Product } from 'app/types';
import styles from './product-card.module.scss';

const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  return (
    <Link
      className={styles.card}
      aria-label={`Open ${product.title}`}
      href={`/products/${product.id}`}
    >
      <h3>{product.title}</h3>
      <div className={styles.card__meta}>
        {product.category} • Rating: {product.rating?.rate ?? 'N/A'}
      </div>
      <div className={styles.card__content}>
        <div className={styles.card__price}>${product.price.toFixed(2)}</div>
        <img
          src={product.image}
          alt={product.title}
          className={styles.card__image}
        />
      </div>
    </Link>
  );
};

export default ProductCard;
