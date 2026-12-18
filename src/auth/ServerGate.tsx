import { useEffect, useState, type PropsWithChildren } from 'react';
import { Loader2 } from 'lucide-react';
import { checkHealth } from '@/api/health';
import { Button } from '@/components/ui/button';

const POLL_INTERVAL_MS = 4000;
const MAX_WAIT_MS = 90000;

// Persiste entre navegaciones (/ <-> /admin) para no volver a sondear.
let serverReady = false;

const sleep = (ms: number, signal: AbortSignal) =>
   new Promise<void>((resolve) => {
      const id = setTimeout(resolve, ms);
      signal.addEventListener('abort', () => {
         clearTimeout(id);
         resolve();
      });
   });

/** Bloquea el render (y por tanto las peticiones) hasta que /health responda 200. */
export const ServerGate = ({ children }: PropsWithChildren) => {
   const [status, setStatus] = useState<'connecting' | 'ready' | 'timeout'>(
      serverReady ? 'ready' : 'connecting',
   );
   const [attempt, setAttempt] = useState(0);

   useEffect(() => {
      if (serverReady) return;
      const controller = new AbortController();
      const { signal } = controller;

      const poll = async () => {
         const start = Date.now();
         while (!signal.aborted && Date.now() - start < MAX_WAIT_MS) {
            if (await checkHealth(signal)) {
               serverReady = true;
               setStatus('ready');
               return;
            }
            await sleep(POLL_INTERVAL_MS, signal);
         }
         if (!signal.aborted) setStatus('timeout');
      };
      poll();

      return () => controller.abort();
   }, [attempt]);

   if (status === 'ready') return children;

   return (
      <div className='min-h-screen flex flex-col items-center justify-center gap-4 p-6 text-center'>
         {status === 'connecting' ? (
            <>
               <Loader2 className='h-8 w-8 animate-spin' />
               <p className='text-lg font-medium'>Conectando con el servidor…</p>
               <p className='text-sm text-muted-foreground'>
                  Puede tardar hasta un minuto
               </p>
            </>
         ) : (
            <>
               <p className='text-lg font-medium'>
                  No se pudo conectar con el servidor
               </p>
               <Button
                  onClick={() => {
                     setStatus('connecting');
                     setAttempt((a) => a + 1);
                  }}
               >
                  Reintentar
               </Button>
            </>
         )}
      </div>
   );
};
