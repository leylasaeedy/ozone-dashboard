import { useQuery } from '@tanstack/react-query';
import { Product } from '../types';
import { queryKeys } from './queryKeys';
import { API_BASE_URL } from './api.onstants';

const fetchProduct = async (id: string): Promise<Product> => {
  const res = await fetch(`${API_BASE_URL}/products/${id}`);
  if (!res.ok) throw new Error('Failed to fetch product');
  return res.json();
};

export const useProductDetailsQuery = (id: string) => {
  return useQuery<Product, Error>({
    queryKey: queryKeys.productDetails(id),
    queryFn: () => fetchProduct(id),
    enabled: !!id,
  });
};
