export const queryKeys = {
  products: ['products'],
  productDetails: (id: string) => ['product', id] as const,
};
