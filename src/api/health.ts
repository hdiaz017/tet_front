import axios from 'axios';

// /health cuelga de la raíz del servidor, no de /api: usamos solo el origen de VITE_API_URL.
const healthUrl = () =>
   new URL('/health', new URL(import.meta.env.VITE_API_URL, location.origin))
      .href;

/** GET /health público (sin token). true si responde 200. */
export const checkHealth = async (signal: AbortSignal) => {
   try {
      const res = await axios.get(healthUrl(), {
         signal,
         timeout: 10000,
      });
      return res.status === 200;
   } catch {
      return false;
   }
};
