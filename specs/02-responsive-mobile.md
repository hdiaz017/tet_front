# SPEC 02 — Diseño responsive para móvil y tablet

> **Estado:** approved
> **Depende de:** ninguna (SPEC 01 ya aprobada; no hay conflicto)
> **Fecha:** 2026-12-17
> **Objetivo:** Que login, tienda (POS) y `/admin` sean usables sin scroll horizontal en pantallas desde 360px hasta tablet, sin cambiar estilo ni funcionalidad.

## Por qué existe esta spec

`index.html` ya tiene el meta viewport, pero los layouts usan anchos fijos: `CartTicket` `w-150`, `FilterSideBar` `w-60`, `AdminSidebar` `w-64`, `ProductsGrid` en `flex gap-8` con `px-8`, columnas `w-100`/`w-50` en `AdminProductsPage`, y grids `md:grid-cols-7` en el dashboard. En móvil se desborda todo.

## Alcance

**Dentro:**

- Objetivo: ≥360px y tablet, con breakpoints por defecto de Tailwind (`sm`/`md`/`lg`).
- **Login** (`LoginfForm.tsx`): verificar/ajustar.
- **Tienda:** `CustomHeader` (buscador hoy oculto bajo `md`; botones Logout/DashBoard), `ProductsGrid` (apilar: filtros → productos → ticket bajo `lg`), `FilterSideBar` (sin `w-60` fijo), `CartTicket` (sin `w-150`; filas como tarjetas bajo `md`), `TicketTitle`, `CustomPagination`.
- **Admin:** `AdminLayout`/`AdminSidebar` como drawer con botón hamburguesa en `AdminHeader` bajo `md`; sidebar fijo desde `md`. `AdminProductsPage`: tarjetas bajo `md`, tabla desde `md`. `ProductForm`, `AdminProductPage` y botones superiores sin desborde.
- **Dashboard:** grids `md:grid-cols-7` → una columna bajo `md`; gráficas Recharts legibles (sin `margin.left` que corte etiquetas), `RecentSales` sin desborde.

**Fuera de alcance:**

- Rediseño visual (colores, tipografía, estilo) y cambios funcionales.
- Soporte <360px, orientación horizontal específica, PWA/gestos táctiles.
- Ticket como panel/barra inferior o pestañas (descartado; queda apilado).
- Botones de `AdminSidebar` "Configuración" y "Cerrar Sesión" siguen sin lógica (solo se adaptan visualmente).
- Control de roles en `/admin`.

## Modelo de datos

No introduce estructuras de datos. Solo estado local de UI: `isSidebarOpen: boolean` (abierto/cerrado del drawer admin), compartido entre `AdminHeader` y `AdminSidebar` vía `AdminLayout`.

## Plan de implementación

1. **Base y login.** Revisar `LoginfForm.tsx` a 360px y corregir lo que desborde. Verificación: login usable en 360px.
2. **Tienda: header y cuadrícula.** `CustomHeader`: buscador visible en móvil (fila propia o icono) y botones compactos. `ProductsGrid`: `px-4 sm:px-8`, layout `flex-col lg:flex-row`, orden filtros → productos → ticket. `FilterSideBar`: `w-full lg:w-60`. Verificación: sin scroll horizontal en `/` a 360px y 768px.
3. **Ticket responsive.** `CartTicket`: `w-full lg:w-150`, quitar `max-h-125` rígido en móvil si corta contenido; bajo `md` cada ítem es tarjeta (nombre, cantidad con `quantityField`, precio, subtotal, quitar) y se conserva la tabla desde `md`. `TicketTitle` y sección de pago (`grid-cols-2`) apilan bajo `sm`. Verificación: agregar, cambiar cantidad, quitar y finalizar venta funcionan en 360px.
4. **Admin: layout y drawer.** `AdminLayout` mantiene `isSidebarOpen`; `AdminHeader` muestra botón hamburguesa bajo `md`; `AdminSidebar` es `hidden md:flex` en desktop y panel superpuesto con fondo oscuro en móvil que se cierra al navegar o tocar fuera. Si el shadcn `sheet` (base-ui) aporta valor, añadirlo en `src/components/ui/sheet.tsx`; si no, implementación manual sin dependencias nuevas. Verificación: navegar entre Dashboard/Productos en 360px.
5. **Admin: productos.** `AdminProductsPage`: tarjetas bajo `md` (imagen, nombre, categoría, precio, stock, acciones; ID oculto) y tabla desde `md`; la cabecera con botón "Agregar Producto" apila bajo `sm`. `ProductForm`/`AdminProductPage`: botones superiores `flex-wrap`, paddings `p-4 sm:p-6`. Verificación: crear y editar un producto en 360px.
6. **Dashboard.** `DashboardPage`: grids a `grid-cols-1` bajo `md`, `col-span-*` solo desde `md`; ajustar `margin` de gráficas; `RecentSales` sin desborde. Verificación: sin scroll horizontal ni etiquetas cortadas a 360px.
7. **Barrido final.** Revisar todas las rutas a 360, 768, 1024 y 1440px; confirmar que desktop no cambió.

## Criterios de aceptación

- [ ] `pnpm build`, `npx tsc -b` y `pnpm lint` terminan sin errores nuevos.
- [ ] A 360px, `/auth/login`, `/`, `/admin`, `/admin/products` y `/admin/products/new` no tienen scroll horizontal de página (`document.documentElement.scrollWidth <= innerWidth`).
- [ ] A 360px el buscador de la tienda es accesible y filtra por `query` como en desktop.
- [ ] En `/` bajo `lg` el orden es filtros → productos → ticket, todo a ancho completo.
- [ ] En el ticket bajo `md` se puede cambiar cantidad, quitar ítems, capturar el dinero recibido y finalizar la venta.
- [ ] En `/admin` bajo `md` el sidebar está oculto; el botón hamburguesa lo abre y se cierra al elegir una ruta o tocar fuera.
- [ ] En `/admin/products` bajo `md` se muestran tarjetas con las mismas acciones (editar, etc.) que la tabla; desde `md` se muestra la tabla.
- [ ] Gráficas del dashboard se muestran completas en una columna bajo `md`.
- [ ] A 1024px y 1440px el aspecto y comportamiento coinciden con el actual (sin regresiones visibles).
- [ ] Sin cambios en `actions/`, `hooks/`, stores ni tipos.

## Decisiones

- **Sí:** ticket apilado debajo del catálogo. Cero componentes nuevos; el panel inferior/tabs se descartaron por complejidad.
- **Sí:** drawer con hamburguesa en admin. Patrón estándar y conserva el sidebar actual en desktop.
- **Sí:** tarjetas bajo `md` en vez de scroll horizontal. Mejor lectura en el POS; costo: renderizar dos vistas (`hidden md:block` / `md:hidden`) sobre los mismos datos.
- **Sí:** mobile-first con clases Tailwind existentes; los breakpoints por defecto bastan.
- **No:** rediseño visual ni cambios funcionales.
- **No:** soporte <360px.

## Riesgos

| Riesgo                                                                                    | Mitigación                                                                                   |
| ----------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| Duplicar markup (tarjeta + fila) deriva en inconsistencias                                | Extraer un subcomponente por ítem que reciba el mismo objeto; lógica de acciones compartida. |
| `quantityField` (en `useCartTotal`) está pensado para celda de tabla                      | Verificar su layout en tarjeta; ajustar solo clases.                                         |
| `AdminLayout` usa `h-screen` + `overflow-hidden`; en móvil la barra del navegador recorta | Usar `h-dvh`.                                                                                |
| Gráficas Recharts con `margin={{ left: 40 }}` cortan etiquetas                            | Ajustar márgenes por pantalla o reducir `left`.                                              |
| No hay test runner                                                                        | Verificación manual en DevTools (360/768/1024/1440px).                                       |

## Lo que **no** está en esta spec

- Rediseño visual, nuevas funciones, roles, soporte <360px, PWA, ticket en panel inferior.
