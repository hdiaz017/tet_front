import { Button } from '@/components/ui/button';
import { ProductCard } from './ProductCard';
import { FilterSideBar } from './FilterSideBar';
import { usePaginationMockData } from '../hooks/usePaginationMockData';
import { CartTicket } from './CartTicket';

export const ProductsGrid = () => {
   const { offsetProducts, isError, refetch } = usePaginationMockData();
   return (
      <section className='py-12 px-4 sm:px-8'>
         <div className='container mx-auto'>
            <div className='flex items-center justify-between mb-8'>
               <div className='flex flex-col gap-8 w-full lg:flex-row'>
                  <div className='order-2 lg:order-none flex-1 min-w-0'>
                     {isError && (
                        <div className='flex flex-col items-center gap-3 py-12 text-center'>
                           <p>No se pudo conectar con el servidor</p>
                           <Button variant='outline' onClick={() => refetch()}>
                              Reintentar
                           </Button>
                        </div>
                     )}
                     <div className='  grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-5'>
                        {offsetProducts.map((product) => (
                           <ProductCard product={product} key={product.id} />
                        ))}
                     </div>
                  </div>

                  <div className='contents lg:flex lg:flex-col lg:items-end lg:space-y-6'>
                     <div className='order-1 lg:order-none w-full lg:w-auto'>
                        <FilterSideBar />
                     </div>
                     <div className='order-3 lg:order-none w-full lg:w-auto'>
                        <CartTicket />
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </section>
   );
};
