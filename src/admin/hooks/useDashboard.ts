import {
   startOfDay,
   startOfYear,
   startOfWeek,
   startOfMonth,
   isSameDay,
   addDays,
   addMonths,
   format,
   isSameMonth,
} from 'date-fns';
import { useSales } from './useSales';
import { useProducts } from '@/shop/hooks/useProducts';

export const useDashboard = () => {
   const { data: sales, isPending } = useSales();
   const { data: products, isPending: productsPending } = useProducts();
   // 1. Calcular métricas globales
   const today = startOfDay(new Date());
   const startOfThisYear = startOfYear(new Date());

   const startOfThisWeek = startOfWeek(today, { weekStartsOn: 1 });
   const startOfThisMonth = startOfMonth(today);

   const stats = {
      ventasDia:
         sales?.data
            ?.filter((s) => isSameDay(new Date(s.soldAt), new Date()))
            .reduce((acc, s) => acc + s.totalAmount, 0) || 0,

      gananciasDia:
         sales?.data
            ?.filter((s) => isSameDay(new Date(s.soldAt), new Date()))
            .reduce((acc, s) => acc + s.totalAmount, 0) || 0, // Asumiendo que totalAmount es la ganancia

      gananciasSemana:
         sales?.data
            ?.filter((s) => new Date(s.soldAt) >= startOfThisWeek)
            .reduce((acc, s) => acc + s.totalAmount, 0) || 0,

      gananciasMes:
         sales?.data
            ?.filter((s) => new Date(s.soldAt) >= startOfThisMonth)
            .reduce((acc, s) => acc + s.totalAmount, 0) || 0,
   };

   // 2. Transformar datos para las gráficas (Últimos 7 días)
   const chartData = Array.from({ length: 5 }).map((_, i) => {
      const date = addDays(startOfThisWeek, i);
      const dayName = date.toLocaleDateString('es-ES', { weekday: 'short' });

      // Sumar ventas de ese día específico
      const dayTotal =
         sales?.data
            ?.filter((s) => isSameDay(new Date(s.soldAt), date))
            .reduce((acc, s) => acc + s.totalAmount, 0) || 0;

      return {
         name: dayName,
         ventas: dayTotal,
         ganancias: dayTotal * 0.7, // Ejemplo: simulando que la ganancia es el 70% de la venta
      };
   });
   const monthlyData = Array.from({ length: 12 }).map((_, i) => {
      const date = addMonths(startOfThisYear, i);
      const monthName = format(date, 'MMM', { locale: undefined }); // Ej: "ene", "feb"

      const monthTotal =
         sales?.data
            ?.filter((s) => isSameMonth(new Date(s.soldAt), date))
            .reduce((acc, s) => acc + s.totalAmount, 0) || 0;

      return { name: monthName, total: monthTotal };
   });

   const recentSales =
      sales?.data
         ?.sort(
            (a, b) =>
               new Date(b.soldAt).getTime() - new Date(a.soldAt).getTime(),
         ) // Ordenar descendente
         .slice(0, 10) || [];

   const getTopProducts = () => {
      if (!sales || !products) return [];

      const productCounts: Record<string, number> = {};

      sales.data.forEach((sale) => {
         sale.items.forEach((item) => {
            productCounts[item.productId] =
               (productCounts[item.productId] || 0) + item.quantity;
         });
      });

      return Object.entries(productCounts)
         .map(([id, qty]) => ({
            name:
               products.find((p) => p.id === id)?.name ||
               'Producto desconocido',
            qty,
         }))
         .sort((a, b) => b.qty - a.qty)
         .slice(0, 5);
   };

   const topProductsData = getTopProducts();

   return {
      stats,
      chartData,
      recentSales,
      products,
      isPending,
      productsPending,
      monthlyData,
      topProductsData,
   };
};
