import { Navigate, useNavigate, useParams } from 'react-router';
import { useProduct } from '@/admin/hooks/useProduct';
import { ProductForm } from './components/ProductForm';
import type { Product } from '@/types/product.interface';
import { toast } from 'sonner';

export const AdminProductPage = () => {
   const navigate = useNavigate();
   const { id } = useParams();
   const { data: product, isLoading, isError, mutation } = useProduct(id || '');

   const handleSubmit = async (productLike: Partial<Product>) => {
      await mutation.mutateAsync(productLike, {
         onSuccess: (data) => {
            toast.success('Producto actualizado correctamente', {
               position: 'top-center',
            });
            navigate(`/admin/products/${data.id}`);
         },
         onError: (error) => {
            console.log(error);
            toast.error('Error al actualizar el producto', {
               position: 'top-center',
            });
         },
      });
   };
   const productTitle = id === 'new' ? 'Nuevo producto' : 'Editar producto';
   const productSubtitle =
      id === 'new'
         ? 'Aquí puedes crear un nuevo producto.'
         : 'Aquí puedes editar el producto.';

   if (isError) {
      return <Navigate to='/admin/products' />;
   }
   if (isLoading) {
      return (
         <div className='flex justify-center p-10'>Cargando producto...</div>
      );
   }
   if (!product) {
      return <Navigate to='/admin/products' />;
   }

   return (
      <ProductForm
         product={product}
         title={productTitle}
         subtitle={productSubtitle}
         onSubmit={handleSubmit}
      />
   );
};
