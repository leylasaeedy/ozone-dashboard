import React from 'react';
import Head from 'next/head';
import SearchBar from 'app/components/features/SearchBar/SearchBar.component';
import CategoryFilter from 'app/components/features/CategoryFilter/CategoryFilter.component';
import SortSelect from 'app/components/features/SortSelect/SortSelect.component';
import ProductList from 'app/components/features/ProductList/ProductList.component';
import { useProducts } from '@/hooks/useProducts';
import { useFilters } from '@/hooks/useFilters';
import styles from './product-list-page.module.scss';

const ProductListPage: React.FC = () => {
  const { filtered, categories, loading, error, averagePrice } = useProducts();
  const { reset } = useFilters();

  return (
    <>
      <Head>
        <title>Mini Product Dashboard</title>
      </Head>

      <div className="header">
        <h1>Mini Product Dashboard</h1>
      </div>

      <div className="controls">
        <SearchBar />
        <CategoryFilter categories={categories} />
        <SortSelect />
        <button className={`control ${styles.resetButton}`} onClick={reset}>
          Reset
        </button>
      </div>

      <div className="avgPrice">Average price (filtered): ${averagePrice}</div>

      {loading && <div>Loading products...</div>}
      {error && <div className={styles.error}>Error: {error}</div>}
      {!loading && !error && <ProductList products={filtered} />}
    </>
  );
};

export default ProductListPage;
