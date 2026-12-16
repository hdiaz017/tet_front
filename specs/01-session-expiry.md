# SPEC 01 — Cierre de sesión al expirar el token

> **Estado:** approved
> **Depende de:** ninguna
> **Fecha:** 2026-12-15
> **Objetivo:** Cuando el token de Supabase expira, la app cierra la sesión, avisa al usuario con un toast y lo regresa a `/auth/login`.

## Por qué existe esta spec

`authStatus` solo se valida una vez (`hydrate()` al montar). Si el JWT vence con la app abierta, el store sigue en `'authenticated'`, el backend responde 401 y el usuario permanece en `/` o `/admin`. Se decidió no agregar lógica de tiempo propia: la duración de la sesión es la expiración del JWT de Supabase.

## Alcance

**Dentro:**

- Desactivar la renovación automática de Supabase para que la sesión termine al vencer el token.
- Acción `expireSession` en `useAuthStore` que limpia `localStorage['authToken']`, deja `user: null` y `authStatus: 'not-authenticated'`.
- Interceptor de respuesta en `tetApi` que ante un 401 llama a `expireSession`.
- Toast en español: "Tu sesión expiró. Inicia sesión de nuevo."
- Redirección a `/auth/login` mediante `AuthenticadedRoute` (ya hace `<Navigate>` al cambiar `authStatus`).

**Fuera de alcance (otras specs):**

- Cierre por inactividad del usuario o duración máxima desde el login.
- Timer local que cierre la sesión al vencer `exp` sin que haya peticiones.
- Escuchar `supabase.auth.onAuthStateChange`.
- Volver a la ruta anterior tras reingresar.
- Control de roles en `/admin`.
- Limpiar la caché de React Query y el `cart.store` al expirar (hoy tampoco se limpian en el logout manual).

## Modelo de datos

No introduce estructuras de datos nuevas. Solo agrega una acción al contrato `AuthStore` (`src/types/user.interface`):

```ts
expireSession: () => void;
```

Claves existentes que se reutilizan: `localStorage['authToken']`.

## Plan de implementación

1. `src/lib/supabase.ts`: crear el cliente con `{ auth: { autoRefreshToken: false, persistSession: false } }`. Prueba manual: login y logout siguen funcionando.
2. `src/types/user.interface.ts` y `src/store/auth.store.ts`: agregar `expireSession`. Si `authStatus !== 'authenticated'` no hace nada (evita toasts duplicados cuando varias peticiones fallan a la vez). Si lo está: `toast.error(...)` (`sonner`), `localStorage.removeItem('authToken')`, `set({ user: null, authStatus: 'not-authenticated' })`.
3. `src/api/tetApi.ts`: añadir `interceptors.response.use` que, si `error.response?.status === 401`, llame `useAuthStore.getState().expireSession()`, y siempre haga `Promise.reject(error)`. Prueba manual: poner un `authToken` inválido en localStorage con la sesión abierta y disparar una petición; debe aparecer el toast y volver a `/auth/login`.

## Criterios de aceptación

- [ ] `pnpm build` y `npx tsc -b` terminan sin errores.
- [ ] Con sesión iniciada, si el backend responde 401 a cualquier petición de `tetApi`, la app navega a `/auth/login`.
- [ ] En ese caso aparece exactamente un toast "Tu sesión expiró. Inicia sesión de nuevo.", aunque fallen varias peticiones simultáneas.
- [ ] Tras la expiración, `localStorage['authToken']` no existe y `useAuthStore.getState().authStatus === 'not-authenticated'`.
- [ ] Desde `/auth/login` el usuario puede iniciar sesión de nuevo y acceder a `/`.
- [ ] Un 401 con el usuario ya no autenticado no dispara toast ni cambios de estado.
- [ ] Respuestas con otros códigos (400, 403, 404, 500) no cierran la sesión.
- [ ] El login con credenciales incorrectas sigue mostrando su error actual (no pasa por `tetApi`).
- [ ] Recargar la página con un token vencido sigue llevando a `/auth/login` (comportamiento de `hydrate()` intacto).

## Decisiones

- **Sí:** la duración de la sesión es la expiración del JWT de Supabase. No se agrega lógica de tiempo propia.
- **Sí:** desactivar `autoRefreshToken`. Con renovación activa el token en memoria de Supabase cambiaría, pero `localStorage['authToken']` quedaría viejo y el backend daría 401 con la sesión "viva".
- **Sí:** `persistSession: false`. La app guarda su propio token; evita que Supabase reintente renovar una sesión persistida.
- **Sí:** detección por interceptor 401. Cubre cualquier acción del usuario sin tocar cada hook.
- **Sí:** la redirección la hace el router reactivamente (`AuthenticadedRoute`), no `window.location`. Conserva el estado de la SPA y evita recargas.
- **No:** `onAuthStateChange`. Sin renovación y con `persistSession: false` no aporta eventos útiles.
- **No:** timer local en `exp`. El usuario inactivo permanece en pantalla hasta su siguiente acción; se acepta.
- **No:** inactividad ni duración máxima propias. Se descartaron por requerir definir N y más superficie.
- **No:** redirigir a la ruta anterior. Amplía el alcance.

## Riesgos

| Riesgo                                                                                                                         | Mitigación                                                                                                            |
| ------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------- |
| El backend no responde 401 con token vencido (p. ej. 403 o 500)                                                                | Verificar el código real del backend en el paso 3; si difiere, ajustar el interceptor en esa misma spec.              |
| React Query reintenta las queries fallidas (3 veces por defecto) y genera varios 401                                           | `expireSession` es idempotente: solo actúa si `authStatus === 'authenticated'`.                                       |
| Sin renovación, la sesión dura lo que dure el JWT configurado en Supabase (por defecto 1 h) y el usuario tendrá que reingresar | Si es corto para operar el punto de venta, aumentar el JWT expiry en el dashboard de Supabase (sin cambio de código). |
| `supabase.auth.signOut()` sin sesión persistida                                                                                | `logout` ya captura errores y limpia el estado igual; verificar en el paso 1.                                         |
| Usuario inactivo no es expulsado hasta su próxima petición                                                                     | Aceptado; un timer local queda para otra spec.                                                                        |

## Lo que **no** está en esta spec

- Cierre por inactividad o duración máxima desde el login.
- Timer local al vencer el token.
- `onAuthStateChange` y renovación de token.
- Restaurar la ruta anterior tras el login.
- Roles en `/admin`.
- Limpieza de caché de React Query y del carrito al expirar.
