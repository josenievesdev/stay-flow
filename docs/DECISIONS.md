# Decisions

**Formato:** registro ligero de decisiones
**Última actualización:** 2026-08-11

## Índice

| ID | Decisión | Estado |
| --- | --- | --- |
| ADR-001 | Next.js App Router | Aceptada |
| ADR-002 | Route groups para público y administración | Aceptada |
| ADR-003 | Tokens CSS semánticos `--cr-*` | Aceptada |
| ADR-004 | Mocks tipados fuera de JSX | Aceptada |
| ADR-005 | Server Components por defecto | Aceptada |
| ADR-006 | Supabase diferido | Aceptada |
| ADR-007 | Features creadas con lógica real | Aceptada |
| ADR-008 | Media DEMO local | Actualizada |
| ADR-009 | npm y dependencias mínimas | Aceptada |
| ADR-010 | Vitest y Playwright por capas | Aceptada |
| ADR-011 | WhatsApp provisional | Sustituida |
| ADR-012 | Stitch como dirección visual | Histórica, sustituida |
| ADR-013 | Flujo de consulta anterior | Histórica, sustituida |
| ADR-014 | Umbral como dirección de home | Histórica, sustituida |
| ADR-015 | Pen y El Registro como foundation oficial | Aceptada |
| ADR-016 | Limpieza definitiva sin runtime visual heredado | Aceptada |

## ADR-001 · Next.js App Router

Usar Next.js 16 con App Router, React 19 y TypeScript estricto. Las convenciones se validan contra la documentación instalada en `node_modules/next/dist/docs/`.

## ADR-002 · Route groups

Separar `(public)` y `(admin)` sin alterar las URLs. Público y consola comparten identidad, no layout ni densidad.

## ADR-003 · Tokens CSS semánticos

Centralizar colores, tipografía y geometría en `src/styles/casa-raiz.css`. JSX no contiene fuentes ni hexadecimales. `globals.css` solo carga Tailwind como infraestructura y el sistema Casa Raíz.

## ADR-004 · Mocks tipados

Todo dato DEMO o provisional vive en `src/mocks/casa-raiz/` y satisface contratos de `src/types/casa-raiz.ts`. Los componentes no inventan ubicaciones, tarifas, personas ni operación.

## ADR-005 · Servidor por defecto

Mantener Server Components salvo interacción necesaria. Actualmente solo el menú móvil público requiere `use client`.

## ADR-006 · Supabase diferido

No instalar SDK ni crear clientes hasta aprobar modelo, tenancy, autenticación y RLS. `src/lib/supabase/README.md` conserva únicamente el límite previsto.

## ADR-007 · Features bajo demanda

No crear APIs, repositorios, rutas administrativas ni carpetas especulativas. Cada feature nace con lógica, contrato y pruebas reales.

## ADR-008 · Media DEMO local

Usar localmente las fotografías seleccionadas en Pen y servirlas con `next/image`. `next.config.ts` no permite hosts remotos. Antes de producción deben sustituirse por activos aprobados y con licencia documentada.

## ADR-009 · npm y dependencias mínimas

Mantener npm y evitar librerías de estado, formularios, fechas, iconos o componentes mientras la plataforma no las necesite.

## ADR-010 · Pruebas por capas

Vitest valida invariantes del registro, clasificación DEMO y media. Playwright valida `/`, navegación, rutas implementadas, registro, responsive, accesibilidad básica y origen local de imágenes en nueve perfiles.

## ADR-011 · WhatsApp provisional

La implementación anterior preparaba mensajes para WhatsApp. Queda sustituida: la foundation actual no recoge, envía ni persiste datos y no contiene número o URL de WhatsApp.

## ADR-012 · Stitch

Stitch fue una dirección visual pública previa. Está sustituida por ADR-015 y se conserva solo en Git. No quedan rutas, componentes, CSS, mocks, imágenes ni referencias de diseño activas.

## ADR-013 · Consulta anterior

El booking de dos pasos y sus utilidades pertenecían al sistema anterior. Fueron retirados. Público · 03 será implementado desde Pen cuando sus reglas y canal sean aprobados.

## ADR-014 · Umbral

Umbral fue una dirección temporal de la home. Está sustituida por ADR-015 y existe solo en el historial Git.

## ADR-015 · Pen y El Registro

`design/casa-raiz-product.pen` es la única autoridad. Cada propiedad tiene número permanente; los estados oficiales son Detectada, En estudio, Negociación, En obra y Abierta. Público, administración, tipos, mocks y futura base de datos comparten este mecanismo.

## ADR-016 · Limpieza definitiva

Eliminar del working tree todos los sistemas visuales anteriores, sus rutas, CSS, componentes, mocks, assets, tests y referencias exportadas. No mantener compatibilidad visual ni componentes “por si acaso”. Git es el archivo histórico.

Consecuencia: el único runtime visual vive en `src/components/casa-raiz/` y `src/styles/casa-raiz.css`; las únicas rutas públicas son `/`, `/casas/[slug]` y `/solicitar-estancia`.

## Decisiones abiertas

- marca, copy, ubicación y activos definitivos;
- inventario, camas, tarifas, impuestos y políticas;
- ciclo de solicitud y reserva;
- roles, permisos, privacidad y jurisdicción;
- CMS, idiomas y publicación;
- despliegue, dominios, analítica y canales productivos.
