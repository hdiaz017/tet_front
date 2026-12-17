import { format } from 'date-fns';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ShoppingCart, Clock } from 'lucide-react';
import type { Product, Sale } from '@/types/product.interface';

interface RecentSalesProps {
   sales: Sale[];
   products: Product[] | undefined;
}

export const RecentSales = ({ sales, products }: RecentSalesProps) => {
   return (
      <Card>
         <CardHeader className='flex flex-row items-center justify-between pb-2 space-y-0'>
            <CardTitle className='text-lg font-semibold'>
               Últimas Ventas
            </CardTitle>
            <Clock className='h-5 w-5 text-muted-foreground' />
         </CardHeader>
         <CardContent>
            <div className='space-y-4 h-[300px] overflow-y-auto pr-2'>
               {sales.length === 0 ? (
                  <p className='text-sm text-muted-foreground text-center py-4'>
                     No hay ventas recientes.
                  </p>
               ) : (
                  sales.map((sale) => (
                     <div
                        key={sale.id}
                        className='flex items-center justify-between p-3 border rounded-lg hover:bg-accent transition-colors'
                     >
                        <div className='flex flex-col gap-1 min-w-0'>
                           <div className='flex items-center gap-2'>
                              <ShoppingCart className='h-3 w-3 text-primary' />
                              <span className='text-sm font-medium wrap-break-word min-w-0'>
                                 {sale.items
                                    .map((item) => {
                                       const product = products?.find(
                                          (p) => p.id === item.productId,
                                       );
                                       return `${product?.name || 'Producto'} (x${item.quantity})`;
                                    })
                                    .join(', ')}
                              </span>
                           </div>
                           <span className='text-xs text-muted-foreground'>
                              {format(new Date(sale.soldAt), 'dd MMM, hh:mm a')}
                           </span>
                        </div>
                        <div className='text-sm font-bold shrink-0 pl-2'>
                           ${sale.totalAmount.toLocaleString()}
                        </div>
                     </div>
                  ))
               )}
            </div>
         </CardContent>
      </Card>
   );
};
