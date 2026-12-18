import { useEffect, type PropsWithChildren } from 'react';
import { RouterProvider } from 'react-router';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { appRouter } from './app.router';
import { Toaster } from '@/components/ui/sonner';
import { retryDelay, shouldRetry } from './lib/retry';
import { useAuthStore } from './store/auth.store';

const CheckAuthProvider = ({ children }: PropsWithChildren) => {
   const { hydrate } = useAuthStore();
   useEffect(() => {
      hydrate();
      // Escuchar cambios de sesión en tiempo real
   }, [hydrate]);

   return children;
};

const queryClient = new QueryClient({
   defaultOptions: {
      queries: {
         retry: shouldRetry,
         retryDelay,
         refetchOnWindowFocus: false,
      },
   },
});

export const TetShopApp = () => {
   return (
      <QueryClientProvider client={queryClient}>
         <ReactQueryDevtools initialIsOpen={false} />
         <Toaster richColors theme='light' position='top-center' />

         <CheckAuthProvider>
            <RouterProvider router={appRouter} />
         </CheckAuthProvider>
      </QueryClientProvider>
   );
};
