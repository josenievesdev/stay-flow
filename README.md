# Stay Flow

Plataforma web de Casa Raíz, una colección numerada de propiedades con una experiencia pública y una futura consola operativa.

> **Fuente oficial:** PEN.DEV mediante [`design/casa-raiz-product.pen`](design/casa-raiz-product.pen). Es la única autoridad visual y de producto del working tree. Umbral, Stitch y Claude Design existen únicamente en el historial Git.

## Estado actual

La foundation Pen está implementada sobre Next.js 16 y React 19.

- `/` reproduce **Público · 01 La Colección**.
- `/casas/[slug]` prepara la ficha separada de una propiedad registrada.
- `/solicitar-estancia` prepara el flujo separado de solicitud, sin enviar ni guardar datos.
- `/admin` contiene el shell Pen, su sidebar, selector, topbar y navegación.
- No existen runtime, CSS, mocks, imágenes, layouts ni pruebas visuales de los sistemas anteriores.
- No existen base de datos, autenticación, pagos, reservas reales ni sincronización externa.

## El Registro

Casa Raíz adopta oficialmente **El Registro**:

- cada propiedad recibe un número permanente: `001`, `002`, `003`, `004` y siguientes;
- el número nunca se reutiliza;
- los estados son `Detectada`, `En estudio`, `Negociación`, `En obra` y `Abierta`;
- web, consola, tipos, mocks y futura base de datos comparten esa identidad.

Solo `001` representa conceptualmente la primera sede. Su información concreta sigue pendiente de confirmación. `002`–`004`, ubicaciones, tarifas, capacidades, fotografías, personas, fechas y operación son DEMO.

## Rutas

| Ruta | Alcance actual |
| --- | --- |
| `/` | Colección, concepto, registro, Casa 001, habitaciones, solicitud directa y footer |
| `/casas/[slug]` | Ficha Pen base de una propiedad publicable |
| `/solicitar-estancia` | Formulario Pen preparado, deshabilitado hasta disponer de reglas y persistencia |
| `/admin` | Foundation administrativa; solo `Hoy` está habilitado |

Las antiguas rutas `/sedes`, `/reservar` y `/contacto` fueron retiradas junto con sus layouts. La web pública ya no se concentra en una página de anchors: las vistas de propiedad y solicitud tienen rutas propias.

## Arquitectura

```text
src/
├── app/
│   ├── (public)/
│   └── (admin)/
├── components/
│   └── casa-raiz/
│       ├── ui/
│       ├── public/
│       └── admin/
├── mocks/
│   └── casa-raiz/
├── styles/
│   ├── globals.css
│   └── casa-raiz.css
├── types/
│   └── casa-raiz.ts
└── lib/
    └── supabase/README.md
```

Principios técnicos:

- App Router y Server Components por defecto;
- Client Component únicamente para el menú móvil interactivo;
- tipos de dominio en `src/types/casa-raiz.ts`;
- datos DEMO centralizados en `src/mocks/casa-raiz/`;
- componentes visuales únicamente en `src/components/casa-raiz/`;
- un solo sistema CSS, basado en tokens `--cr-*`;
- imágenes locales servidas con `next/image` desde `public/images/casa-raiz/`.

## Design system

Pen define la paleta hueso, tinta, terracota y musgo, Fraunces para marca/números y Inter para interfaz. Los valores viven en `src/styles/casa-raiz.css`; no hay hexadecimales ni fuentes dispersos en JSX.

Componentes base:

- `Button`, `ButtonLink`, `IconButton`;
- `Input`, `Select`;
- `StatusBadge`, `StatusPill`, `PropertyStatus`;
- `PropertyNumber`, `Divider`, `SectionLabel`;
- `PublicHeader`, `PublicFooter`, `PropertyRegistry`, `PropertyRegistryRow`;
- `PropertyPreview`, `RoomCard`, `DirectBookingCTA`;
- `AdminShell`, `AdminSidebar`, `PropertySwitcher`, `AdminTopbar`.

Consulta [`DESIGN.md`](DESIGN.md) y [`docs/DESIGN_SYSTEM.md`](docs/DESIGN_SYSTEM.md) para las reglas durables.

## Datos y fotografía

Todo contenido comercial actual es DEMO o provisional. Las fotografías fueron seleccionadas en el archivo Pen y descargadas al repositorio para evitar proveedores remotos en runtime. Deben sustituirse por activos propios o licenciados antes de producción.

No se usan URLs de Googleusercontent, Claude, Stitch ni Unsplash en el frontend.

## Responsive y accesibilidad

La implementación se verifica en:

- 320 × 568;
- 390 × 844;
- 430 × 932;
- 768 × 1024;
- 1024 × 768;
- 1366 × 768;
- 1440 × 900;
- 1920 × 1080.

Incluye landmarks semánticos, un único `h1`, skip link, foco visible, navegación por teclado, estados con texto, targets móviles de 44 px y alternativa `prefers-reduced-motion`.

## Stack

| Área | Tecnología |
| --- | --- |
| Framework | Next.js 16.2.12 |
| UI | React 19.2.4 |
| Lenguaje | TypeScript estricto |
| Estilos | CSS semántico + Tailwind CSS 4 como infraestructura |
| Unit tests | Vitest |
| E2E | Playwright |
| Calidad | ESLint, TypeScript, `git diff --check` |

## Desarrollo

```bash
npm install
npm run dev
```

Verificación completa:

```bash
npm run typecheck
npm run lint
npm test
npm run build
npm run test:e2e
git diff --check
```

## Pendiente

- confirmar nombre, ubicación, inventario, tarifas, políticas, copy y fotografía de `001`;
- completar Público 02 y Público 03 con comportamiento real;
- implementar A1–A5 y rutas administrativas profundas;
- aprobar modelo de disponibilidad, solicitud y reserva;
- definir privacidad, roles, permisos y autenticación;
- incorporar persistencia, canales productivos, pagos e integraciones cuando corresponda.

La documentación viva está en `PRODUCT.md`, `DESIGN.md` y `docs/`.
