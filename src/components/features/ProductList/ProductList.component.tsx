import React from 'react';
import { Product } from 'app/types';
import ProductCard from 'app/components/features/ProductCard/ProductCard.component';
import styles from './product-list.module.scss';

const ProductList: React.FC<{ products: Product[] }> = ({ products }) => {
  if (products.length === 0) return <div>No products match your filters.</div>;
  return (
    <div className={styles.grid}>
      {products.map(p => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
};

export default ProductList;
