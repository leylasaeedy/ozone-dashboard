import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useProductDetailsQuery } from 'app/api/productDetails.query';
import styles from './product-detail-page.module.scss';

const ProductDetailPage: React.FC = () => {
  const router = useRouter();
  const { id } = router.query as { id?: string };

  const { data: product, isLoading, error } = useProductDetailsQuery(id || '');

  if (isLoading) return <div>Loading product...</div>;
  if (error)
    return <div className={styles.detail__error}>Error: {error.message}</div>;
  if (!product) return <div>Product not found</div>;

  return (
    <div>
      <Head>
        <title>{product.title} — Product</title>
      </Head>
      <div className={styles.detail}>
        <h2>{product.title}</h2>
        <div className={styles.detail__content}>
          <div className={styles.detail__imgWrap}>
            <img src={product.image} alt={product.title} />
          </div>
          <div className={styles.detail__info}>
            <p className={styles.detail__price}>${product.price.toFixed(2)}</p>
            <p className={styles.detail__meta}>
              Category: {product.category} • Rating:{' '}
              {product.rating?.rate ?? 'N/A'} ({product.rating?.count ?? 0})
            </p>
            <p className={styles.detail__description}>{product.description}</p>
            <Link className={styles.detail__backLink} href="/">
              ← Back to dashboard
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
