import { tetApi } from '@/api/tetApi';
import type { Product } from '@/types/product.interface';

export const createUpdateProductAction = async (
   productLike: Partial<Product>,
): Promise<Product> => {
   const { id, ...rest } = productLike;
   const isCreating = id === 'new';

   rest.stockQuantity = Number(rest.stockQuantity) || 0;
   rest.price = Number(rest.price) || 0;

   const { data } = await tetApi<Product>({
      url: isCreating ? '/products' : `/products/${id}`,
      method: isCreating ? 'POST' : 'PUT',
      data: rest,
   });
   return data;
};
