import { isAxiosError } from 'axios';

const MAX_RETRIES = 4;
const BASE_DELAY_MS = 1000;
const MAX_DELAY_MS = 15000;
const RETRYABLE_STATUS = [429, 502, 503, 504];

/** Reintenta solo errores de red (incluye CORS por 503 sin cabeceras) y 429/502/503/504. */
export const shouldRetry = (failureCount: number, error: unknown) => {
   if (failureCount >= MAX_RETRIES) return false;
   if (!isAxiosError(error)) return false;
   if (error.code === 'ERR_CANCELED') return false;
   if (!error.response) return true;
   return RETRYABLE_STATUS.includes(error.response.status);
};

/** Backoff exponencial (1s, 2s, 4s, 8s) + jitter, tope 15s; respeta Retry-After. */
export const retryDelay = (attempt: number, error: unknown) => {
   if (isAxiosError(error)) {
      const header = error.response?.headers?.['retry-after'];
      if (header) {
         const seconds = Number(header);
         const ms = !isNaN(seconds)
            ? seconds * 1000
            : new Date(header).getTime() - Date.now();
         if (ms > 0) return Math.min(ms, MAX_DELAY_MS);
      }
   }
   const exp = Math.min(BASE_DELAY_MS * 2 ** attempt, MAX_DELAY_MS);
   return Math.min(exp + Math.random() * 500, MAX_DELAY_MS);
};
