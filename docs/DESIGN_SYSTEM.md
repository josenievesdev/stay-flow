# Design System

**Estado:** Foundation Pen oficial

**Última actualización:** 2026-08-11
**Autoridad:** `design/casa-raiz-product.pen`

## Regla principal

PEN.DEV es la foundation visual y de producto. No existe un segundo sistema paralelo. Umbral, Stitch y Claude Design solo permanecen en el historial Git.

## Tokens semánticos

Los valores viven una sola vez en `src/styles/casa-raiz.css`.

| Token | Valor Pen | Rol |
| --- | --- | --- |
| `--cr-bg` | `#F2EEE6` | Campo principal |
| `--cr-surface` | `#F8F6F1` | Superficie administrativa |
| `--cr-surface-alt` | `#E8E2D6` | Campo secundario |
| `--cr-surface-strong` | `#DCD4C4` | Placeholder y contraste |
| `--cr-text` | `#16150F` | Tinta principal |
| `--cr-text-soft` | `#3A362C` | Cuerpo fuerte |
| `--cr-text-muted` | `#6E685A` | Cuerpo secundario |
| `--cr-text-faint` | `#9A9384` | Metadatos |
| `--cr-border` | `#D5CDBC` | Reglas y controles |
| `--cr-accent` | `#B8502E` | Acción terracota |
| `--cr-accent-text` | `#A84526` | Terracota accesible sobre hueso en texto pequeño |
| `--cr-success` | `#3E6B4A` | Estado positivo |
| `--cr-warning` | `#B08423` | Atención |
| `--cr-danger` | `#A33B2A` | Error |
| `--cr-info` | `#3A5A72` | Información |
| `--cr-moss` | `#4A5A3C` | CTA de estancia |
| `--cr-sidebar` | `#16150F` | Sidebar administrativo |
| `--cr-admin-surface` | `#F8F6F1` | Lienzo de consola |
| `--cr-font-brand` | Fraunces | Titulares y números |
| `--cr-font-ui` | Inter | Interfaz y cuerpo |

## Geometría

- lienzo público máximo: 1440 px;
- contenido público: 1312 px;
- sidebar: 264 px;
- topbar: 74 px;
- regla: 1 px;
- radio: 2 px en controles; los estados compactos usan forma pill;
- controles táctiles: mínimo 44 px.

## Componentes

```text
src/components/casa-raiz/
├── ui/
│   ├── button.tsx
│   ├── form-controls.tsx
│   ├── icon.tsx
│   ├── layout.tsx
│   ├── status.tsx
│   └── typography.tsx
├── public/
│   ├── public-header.tsx
│   ├── public-mobile-menu.tsx
│   ├── public-footer.tsx
│   ├── property-registry.tsx
│   ├── property-preview.tsx
│   ├── room-card.tsx
│   └── direct-booking-cta.tsx
└── admin/
    ├── admin-shell.tsx
    ├── admin-sidebar.tsx
    ├── admin-topbar.tsx
    └── property-switcher.tsx
```

No se crean equivalentes fuera de `casa-raiz/`.

## Público

`/` sigue las alturas, retículas y jerarquías de Público · 01:

- hero hasta 900 px con índice 001–003;
- manifiesto compacto;
- registro oscuro 001–004;
- bloque 001 con galería, datos y tres habitaciones;
- CTA musgo;
- footer oscuro con captación 004 y diario.

Móvil usa la composición Pen específica: hero de hasta 430 px, registro claro compacto y CTA fijo inferior. El manifiesto no se comprime dentro del primer recorrido móvil.

## Administración

`/admin` conserva el sidebar, selector, topbar y grupos exactos de Pen. Solo `Hoy` está habilitado. No se muestran métricas, reservas, huéspedes o porcentajes ficticios.

## Media

Todas las imágenes de runtime son locales, DEMO y se sirven mediante `next/image` desde `public/images/casa-raiz/`. No hay host remoto permitido en `next.config.ts`.

## Accesibilidad y responsive

La suite comprueba landmarks, un `h1`, skip link, teclado, navegación móvil, IDs únicos, alt text, targets de 44 px, ausencia de overflow y media local. Los viewports cubren 320 × 568 hasta 1920 × 1080, con atención explícita a 1366 × 768.

En 1440 × 900 también se fijan las alturas de referencia Pen: 900, 726, 1038, 1648, 661 y 629 px para los seis bloques de `/`.
