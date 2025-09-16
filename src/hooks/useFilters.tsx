import { useRouter } from 'next/router';
import { useCallback, useMemo } from 'react';

export type SortOrder = 'price_asc' | 'price_desc' | null;

export const useFilters = () => {
  const router = useRouter();
  const { query, pathname } = router;

  const search = (query.search as string) || '';
  const category = (query.category as string) || null;
  const sort = (query.sort as SortOrder) || null;

  const updateQuery = useCallback(
    (updates: Record<string, string | null>) => {
      const newQuery: Record<string, string> = {};

      Object.keys(query).forEach(key => {
        const value = query[key];
        if (typeof value === 'string') newQuery[key] = value;
      });

      Object.entries(updates).forEach(([k, v]) => {
        if (v) newQuery[k] = v;
        else delete newQuery[k];
      });

      router.replace({ pathname, query: newQuery }, undefined, {
        shallow: true,
      });
    },
    [pathname, query, router]
  );

  const setSearch = useCallback(
    (s: string) => updateQuery({ search: s || null }),
    [updateQuery]
  );
  const setCategory = useCallback(
    (c: string | null) => updateQuery({ category: c }),
    [updateQuery]
  );
  const setSort = useCallback(
    (s: SortOrder) => updateQuery({ sort: s }),
    [updateQuery]
  );
  const reset = useCallback(
    () => router.replace(pathname, undefined, { shallow: true }),
    [router, pathname]
  );

  return useMemo(
    () => ({
      search,
      category,
      sort,
      setSearch,
      setCategory,
      setSort,
      reset,
    }),
    [search, category, sort, setSearch, setCategory, setSort, reset]
  );
};
