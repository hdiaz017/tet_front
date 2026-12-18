import axios from 'axios';

/** GET /health público (sin token). true si responde 200. */
export const checkHealth = async (signal: AbortSignal) => {
   try {
      const res = await axios.get('health', {
         baseURL: import.meta.env.VITE_API_URL,
         signal,
         timeout: 10000,
      });
      return res.status === 200;
   } catch {
      return false;
   }
};
