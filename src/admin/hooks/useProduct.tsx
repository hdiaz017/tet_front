import { createUpdateProductAction } from '@/shop/actions/create-update-product.action';
import { getProductByIdAction } from '@/shop/actions/get-product-id.action';

import { useMutation, useQuery } from '@tanstack/react-query';

export const useProduct = (id: string) => {
   const query = useQuery({
      queryKey: ['product', { id }],
      queryFn: () => getProductByIdAction(id),
      retry: false,
      staleTime: 1000 * 60 * 5,
   });

   const mutation = useMutation({
      mutationFn: createUpdateProductAction,
   });

   return {
      ...query,
      mutation,
   };
};
