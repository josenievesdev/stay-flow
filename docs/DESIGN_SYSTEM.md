# Design System

**Estado:** Foundation Pen · Fase 1 implementada

**Última actualización:** 2026-08-11

**Autoridad:** `design/casa-raiz-product.pen`

## Dirección oficial

Pen reemplaza a Umbral como foundation visual y de producto. Umbral y Stitch permanecen archivados como historia del proyecto, pero no deciden el runtime de `/` ni de `/admin`.

La identidad de Casa Raíz se organiza alrededor de **El registro**: cada propiedad recibe un número permanente, consecutivo y no reutilizable. El número conecta la colección pública con la futura operación administrativa.

## Principios

1. Los números, estados y filas expresan estructura de producto; no son ornamento.
2. Público y administración comparten tokens y semántica, pero no densidad ni composición.
3. Fraunces identifica la marca, los títulos y los números del registro; Inter sirve navegación, controles, cuerpo y datos.
4. Los controles son rectangulares, las líneas son de 1 px y las cápsulas se reservan para estados compactos.
5. Solo `001` representa una propiedad activa conceptual. `002`–`004`, habitaciones, fotografías y operación son DEMO o provisionales.
6. Una solicitud inicia una conversación; nunca confirma disponibilidad ni reserva.

## Tokens semánticos

Los valores viven en `src/styles/casa-raiz.css`. Los componentes migrados consumen únicamente roles `--cr-*`.

| Token | Valor inicial | Rol |
| --- | --- | --- |
| `--cr-bg` | `#F2EEE6` | Campo principal |
| `--cr-surface` | `#F8F6F1` | Superficie elevada por contraste |
| `--cr-surface-muted` | `#E8E2D6` | Secciones secundarias |
| `--cr-text` | `#16150F` | Tinta principal |
| `--cr-text-muted` | `#6E685A` | Texto secundario |
| `--cr-border` | `#D5CDBC` | Reglas y controles |
| `--cr-accent` | `#B8502E` | Acción y registro activo |
| `--cr-on-accent` | `#FFFFFF` | Texto sobre acciones sólidas |
| `--cr-success` | `#42694B` | Estado positivo |
| `--cr-warning` | `#8A5A1F` | Estado de atención |
| `--cr-danger` | `#9D3E34` | Error o riesgo |
| `--cr-info` | `#365F73` | Estado informativo |
| `--cr-sidebar` | `#16150F` | Sidebar y campos oscuros |
| `--cr-sidebar-text` | `#F2EEE6` | Texto principal sobre sidebar |
| `--cr-sidebar-muted` | `#AAA292` | Texto secundario sobre sidebar |
| `--cr-font-brand` | Fraunces | Marca, títulos y números |
| `--cr-font-ui` | Inter | Interfaz y lectura funcional |

La paleta inicial reproduce Pen. La pasada cromática y tipográfica posterior no debe exigir cambios de markup.

## Componentes base

La foundation reutilizable vive en `src/components/casa-raiz/ui/`:

| Archivo | Componentes |
| --- | --- |
| `button.tsx` | `Button`, `ButtonLink`, `IconButton` |
| `form-controls.tsx` | `Input`, `Select` y mensajes accesibles |
| `status.tsx` | `StatusBadge`, `PropertyStatus` y etiquetas de ciclo |
| `typography.tsx` | `SectionLabel`, `Metric`, `PropertyNumber` |
| `layout.tsx` | `Divider`, `EmptyState` |

Los componentes públicos Pen están en `src/components/casa-raiz/public/`. El shell administrativo está en `src/components/casa-raiz/admin/shared/`. No se crean equivalentes paralelos con otros nombres.

## Superficie pública

`/` implementa “Público · 01 La Colección” mediante:

- header responsive y navegación por anclas;
- hero con `001` como identidad permanente;
- explicación del ciclo de propiedad;
- registro `001`–`004`;
- Casa Raíz `001` destacada;
- tres formatos de habitación DEMO;
- reserva directa sin promesa de disponibilidad;
- CTA de captación futura;
- footer con aviso de datos provisionales.

`/casas/[slug]` y `/solicitar-estancia` son estados diferidos de Fase 2. Existen para mantener navegación válida, pero no simulan ficha, inventario o formulario completos.

## Administración

El shell de `/admin` contiene el sidebar aprobado, selector de propiedad, topbar, navegación y estado vacío. La navegación contempla Operación, Alojamiento, Contenido y Administración. Solo `Hoy` está habilitado; A1–A5 y la lógica profunda permanecen diferidos.

## Fotografía

Las imágenes se sirven con `next/image` desde:

```text
public/images/casa-raiz/
├── admin/
├── properties/
├── public/
└── rooms/
```

Son fotografías DEMO. No se usan `googleusercontent.com`, URLs temporales de Claude o Stitch ni contenido incrustado repetidamente en JSX.

## Responsive

La composición se valida en 320 × 568, 360 × 800, 390 × 844, 430 × 932, 768 × 1024, 1024 × 768, 1366 × 768, 1440 × 900 y 1920 × 1080.

- El menú desktop se sustituye por navegación nativa móvil.
- Hero, registro, propiedad, habitaciones, CTA y footer cambian de retícula sin perder orden de lectura.
- Los controles visibles conservan targets mínimos de 44 px en móvil.
- Las imágenes usan contenedores estables, `sizes` y recortes explícitos.
- `prefers-reduced-motion` elimina la entrada fotográfica y cualquier transición no esencial.

## Accesibilidad

- Objetivo WCAG 2.2 AA.
- Un `h1`, landmarks semánticos, skip link y navegación etiquetada.
- Foco visible con contraste suficiente.
- Estados expresados con texto además de color.
- Formularios base con `label`, `aria-describedby` y `aria-invalid`.
- Sin overflow horizontal desde 320 px.

## Límites de Fase 1

No forman parte de esta foundation: ficha completa de `001`, solicitud completa, A1–A5, Supabase, autenticación, reservas reales, pagos, Airbnb o sincronización externa.
