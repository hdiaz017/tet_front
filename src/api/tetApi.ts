import axios from 'axios';
import { useAuthStore } from '@/store/auth.store';

const tetApi = axios.create({
   baseURL: import.meta.env.VITE_API_URL,
});
//todo interceptores
tetApi.interceptors.request.use(
   (config) => {
      // 1. Obtener el token del localStorage (o de donde lo guardes al hacer login)
      const token = localStorage.getItem('authToken');

      // 2. Si el token existe, añadirlo a los headers
      if (token) {
         config.headers.Authorization = `Bearer ${token}`;
      }

      return config;
   },
   (error) => {
      return Promise.reject(error);
   },
);

tetApi.interceptors.response.use(
   (response) => response,
   (error) => {
      if (error.response?.status === 401) {
         useAuthStore.getState().expireSession();
      }
      return Promise.reject(error);
   },
);

export { tetApi };
