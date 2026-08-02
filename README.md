# Stay Flow

Experiencia pública y fundación administrativa para una colección de hostales preparada para evolucionar de una sede a una organización multisede.

## Estado

Esta fase usa únicamente datos simulados. No incluye Supabase, autenticación, reservas reales, pagos ni sincronización con terceros.

El nombre **Casa Raíz**, la ubicación, las imágenes, las cifras y las tarifas son provisionales y están pendientes de confirmar con la cliente.

## Stack

- Next.js 16 con App Router
- React 19
- TypeScript estricto
- Tailwind CSS 4 y variables CSS
- Vitest y Testing Library
- Playwright
- npm

## Rutas

| Ruta | Descripción |
| --- | --- |
| `/` | Presentación editorial de la empresa y la colección |
| `/sedes` | Índice de sedes activas y próximas aperturas |
| `/sedes/[slug]` | Detalle editorial de una sede |
| `/reservar` | Consulta provisional de estancia |
| `/contacto` | Canales demostrativos, consulta y aviso de datos |
| `/admin` | Dashboard operativo provisional |

## Desarrollo

```bash
npm install
npm run dev
```

Abrir `http://localhost:3000`.

## Verificación

```bash
npm run lint
npm run typecheck
npm test
npm run build
npm run test:e2e
```

Playwright inicia el servidor de desarrollo automáticamente. La primera ejecución requiere instalar Chromium con `npx playwright install chromium`.

## Estructura

```text
src/app            Rutas y layouts
src/components     Componentes públicos, administrativos, booking y UI
src/lib            Utilidades y límites de infraestructura
src/mocks          Todo el contenido y datos de demostración
src/styles         Tokens y estilos globales
src/types          Contratos compartidos
docs               Documentación viva de producto y arquitectura
e2e                Pruebas funcionales y responsive
```

Las features de dominio se crearán cuando exista lógica real que ubicar en ellas; no se mantienen directorios vacíos.

## Imágenes

Las URLs de demostración están centralizadas en `src/mocks/company.ts` y `src/mocks/properties.ts`; el host permitido se declara en `next.config.ts`. Deben sustituirse por activos aprobados antes de producción.

## Documentación

Comenzar por `PRODUCT.md`, `DESIGN.md`, `docs/PRODUCT_BRIEF.md`, `docs/BUSINESS_RULES.md`, `docs/INFORMATION_ARCHITECTURE.md` y `docs/DECISIONS.md`.
