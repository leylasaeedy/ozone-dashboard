import { useMemo } from 'react';
import { useFilters } from './useFilters';
import { useProductsQuery } from 'app/api/products.query';

export const useProducts = () => {
  const { search, category, sort } = useFilters();

  const {
    data: all = [],
    isLoading: loading,
    error,
    isError,
  } = useProductsQuery();

  const categories = useMemo(
    () => Array.from(new Set(all.map(p => p.category))),
    [all]
  );

  const filtered = useMemo(() => {
    let arr = all.slice();
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      arr = arr.filter(p => p.title.toLowerCase().includes(q));
    }
    if (category) arr = arr.filter(p => p.category === category);
    if (sort === 'price_asc') arr.sort((a, b) => a.price - b.price);
    if (sort === 'price_desc') arr.sort((a, b) => b.price - a.price);
    return arr;
  }, [all, search, category, sort]);

  const averagePrice = useMemo(() => {
    if (filtered.length === 0) return 0;
    const sum = filtered.reduce((s, p) => s + p.price, 0);
    return +(sum / filtered.length).toFixed(2);
  }, [filtered]);

  return {
    all,
    loading,
    error: isError ? (error as Error)?.message : null,
    filtered,
    categories,
    averagePrice,
  };
};
