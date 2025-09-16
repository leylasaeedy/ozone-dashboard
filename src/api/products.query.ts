import { useQuery } from '@tanstack/react-query';
import { Product } from 'app/types';
import { queryKeys } from './queryKeys';
import { API_BASE_URL } from './api.onstants';

const fetchProducts = async (): Promise<Product[]> => {
  const response = await fetch(`${API_BASE_URL}/products`);

  if (!response.ok) {
    throw new Error(
      `Failed to fetch products: ${response.status} ${response.statusText}`
    );
  }

  const data = await response.json();
  return data as Product[];
};

export const useProductsQuery = () => {
  return useQuery({
    queryKey: queryKeys.products,
    queryFn: fetchProducts,
  });
};
