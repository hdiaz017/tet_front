# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

Package manager is **pnpm** (`pnpm-lock.yaml`).

- `pnpm dev` — Vite dev server
- `pnpm build` — `vite build` (no `tsc` step; type errors don't fail the build, so run `npx tsc -b` separately to type-check)
- `pnpm lint` — ESLint (flat config, TS + react-hooks + react-refresh)
- `pnpm preview` — serve the production build

There is no test runner configured.

## Environment

`.env` needs `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` (Supabase auth) and `VITE_API_URL` (base URL of the separate backend REST API). Netlify deploy uses an SPA fallback redirect (`netlify.toml`).

## Architecture

React 19 + TypeScript + Vite SPA, Tailwind v4, shadcn/ui (base-ui flavor, config in `components.json`, primitives in `src/components/ui`). `@/` aliases `src/`. The React Compiler (babel preset in `vite.config.ts`) is enabled, so avoid manual `useMemo`/`useCallback` unless needed. UI text is in Spanish.

**Entry/providers:** `main.tsx` → `TetShopApp.tsx` wraps `QueryClientProvider`, `Toaster`, and `CheckAuthProvider` (calls `useAuthStore.hydrate()` on mount) around `RouterProvider`.

**Routing (`app.router.tsx`):** `/` is the shop (point of sale: `ShopLayout` → `HomePage`), `/admin` is the dashboard/products area (`AdminLayout`; `products`, `products/:id`), `/auth/login` is login. Routes are guarded by `AuthenticadedRoute` / `NotAuthenticadedRoute` (`src/auth/ProtectedRoutes.tsx`), which render nothing while `authStatus === 'checking'`. There is no role check — any authenticated user can reach `/admin`.

**Two backends:**
- **Supabase** is used only for auth (`src/lib/supabase.ts`, `src/store/auth.store.ts`). The access token is copied to `localStorage['authToken']`, and `hydrate()` validates it with `supabase.auth.getUser(token)`.
- **Own REST API** via axios (`src/api/tetApi.ts`); a request interceptor attaches `Authorization: Bearer <authToken>` from localStorage. All data (products, sales) goes through it.

**Feature layout:** `src/shop` and `src/admin` each follow `actions/` (plain async functions calling `tetApi`, e.g. `get-products.action.ts`, `post-sale.action.ts`) → `hooks/` (TanStack Query wrappers like `useProducts`, `useSales`) → `pages/`/`components/`. `src/admin/hooks/useDashboard.ts` derives all dashboard stats/chart data client-side from the sales + products queries (profit is currently a placeholder, 70% of sales in `chartData`). Note that `src/shop/actions/create-update-product.action.ts` and `get-sales.action.ts` live under `shop` but are used by admin pages.

**State:** Zustand stores with devtools in `src/store` — `auth.store` and `cart.store` (cart caps quantity at `stockQuantity`; `updateQuantity` applies a *delta*, not an absolute value). Server state lives in React Query, not Zustand. Shared types are in `src/types`; `src/mock` holds mock data.

**Forms:** `react-hook-form` (e.g. `admin/pages/products/components/ProductForm.tsx`); toasts via `sonner`.
