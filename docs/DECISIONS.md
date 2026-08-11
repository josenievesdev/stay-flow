# Decisions

**Formato:** Registro ligero de decisiones de arquitectura  
**Última actualización:** 2026-08-11

## Índice

| ID | Decisión | Estado |
| --- | --- | --- |
| ADR-001 | Next.js App Router como base | Aceptada |
| ADR-002 | Route groups para público y administración | Aceptada |
| ADR-003 | Variables CSS como fuente de tokens | Aceptada |
| ADR-004 | Mocks tipados fuera de componentes | Aceptada |
| ADR-005 | Componentes de servidor por defecto | Aceptada |
| ADR-006 | No integrar Supabase en la fundación | Aceptada |
| ADR-007 | Features creadas cuando exista lógica real | Aceptada |
| ADR-008 | Imágenes demostrativas centralizadas | Actualizada por ADR-015 |
| ADR-009 | npm y dependencias mínimas | Aceptada |
| ADR-010 | Vitest y Playwright por capas | Aceptada |
| ADR-011 | Consulta provisional mediante WhatsApp | Temporal |
| ADR-012 | Stitch v4 como dirección visual pública | Sustituida en `/` |
| ADR-013 | Flujo de consulta responsive reutilizable | Aceptada |
| ADR-014 | Umbral como dirección exclusiva de la home | Sustituida por ADR-015 |
| ADR-015 | Pen y El registro como foundation oficial | Aceptada |

## ADR-001 · Next.js App Router

**Contexto:** La plataforma requiere sitio público, panel, rutas futuras de API, SEO y separación entre renderizado de servidor y cliente.

**Decisión:** Usar Next.js estable con App Router, React y TypeScript estricto.

**Consecuencia:** Las APIs y convenciones se validan contra la documentación local de la versión instalada. No se asumen patrones de versiones anteriores.

## ADR-002 · Route groups

**Contexto:** Público y administración tienen densidad y composición diferentes, pero comparten identidad y layout raíz.

**Decisión:** Organizar las rutas en `app/(public)` y `app/(admin)` sin alterar `/` ni `/admin`.

**Consecuencia:** Cada área puede adquirir layouts propios cuando exista una necesidad real.

## ADR-003 · Tokens CSS semánticos

**Contexto:** La paleta debe ser consistente, reemplazable y consumible por Tailwind.

**Decisión:** Definir colores, sombras y tipografías en `src/styles/globals.css`, exponerlos a Tailwind y prohibir hexadecimales en componentes.

**Consecuencia:** Un cambio de marca se concentra en tokens y no en búsquedas globales de color.

## ADR-004 · Mocks tipados

**Contexto:** La interfaz necesita verse completa sin convertir contenido provisional en lógica.

**Decisión:** Centralizar contenido público e información administrativa en `src/mocks`, validados con `satisfies` contra contratos de `src/types`.

**Consecuencia:** Reemplazar mocks por repositorios futuros no obliga a reescribir componentes.

## ADR-005 · Servidor por defecto

**Contexto:** La mayor parte del contenido es editorial, pero menú, diálogo de consulta y formulario requieren estado y eventos del navegador.

**Decisión:** Mantener Server Components por defecto y limitar `use client` al shell de diálogos, sus disparadores y los formularios.

**Consecuencia:** El contenido y las rutas se renderizan en servidor; solo la interacción necesaria se hidrata. Los overlays conservan semántica, foco y cierre nativos mediante `<dialog>`.

## ADR-006 · Supabase diferido

**Contexto:** Las reglas, el modelo y la seguridad aún no están confirmados.

**Decisión:** Reservar el límite `src/lib/supabase` sin instalar SDK, crear clientes ni definir variables.

**Consecuencia:** Se evita una integración prematura y se exige diseñar RLS antes de usar datos reales.

## ADR-007 · Features bajo demanda

**Contexto:** La arquitectura objetivo enumera properties, rooms, availability, pricing, bookings, guests, operations, content y users.

**Decisión:** No crear carpetas vacías ni archivos sin consumidores. La primera pieza de lógica real de cada dominio creará su feature junto con pruebas.

**Consecuencia:** La estructura comunica realidad actual, mientras `INFORMATION_ARCHITECTURE.md` conserva los límites previstos.

## ADR-008 · Imágenes demostrativas

**Contexto:** No se entregaron activos fotográficos.

**Decisión:** Usar temporalmente las imágenes de Stitch v4 para las superficies aprobadas y conservar las referencias anteriores fuera de ese alcance. Las URLs están permitidas en `next.config.ts` y centralizadas en mocks.

**Consecuencia:** Existe dependencia de red respecto a Unsplash y `lh3.googleusercontent.com` durante la demostración. Toda fotografía debe reemplazarse por material real con licencia y permisos antes de producción.

## ADR-009 · npm y dependencias mínimas

**Contexto:** El directorio estaba vacío y no había gestor existente.

**Decisión:** Usar npm. No añadir librería de iconos, estado, formularios, fechas o componentes.

**Consecuencia:** Los iconos necesarios son un componente SVG local y la lógica pura usa APIs de plataforma.

## ADR-010 · Estrategia de pruebas

**Contexto:** Se requieren pruebas unitarias y preparación funcional responsive.

**Decisión:** Vitest cubre validación, fechas, moneda y construcción de mensajes; Playwright cubre rutas, diálogos, formularios, foco, targets táctiles y desbordamiento en diez viewports.

**Consecuencia:** Los componentes de servidor asíncronos futuros se comprobarán por E2E o integración, siguiendo la guía de Next.js.

## ADR-011 · Consulta provisional mediante WhatsApp

**Contexto:** Esta fase necesita iniciar una conversación directa sin almacenar solicitudes ni presentar disponibilidad como confirmada.

**Decisión:** Validar una consulta de dos pasos en cliente, construir un mensaje estructurado y abrir `wa.me`. El número vive en `src/mocks/whatsapp.ts`; un número marcado como provisional falla de forma explícita en producción.

**Consecuencia:** La demostración puede probarse sin backend, pero no constituye un canal productivo. Antes de habilitarlo deben confirmarse contacto, privacidad, antiabuso y un límite de servidor para futuras persistencias.

## ADR-012 · Stitch v4 como dirección visual pública

**Contexto:** Se aprobó una dirección visual concreta para inicio desktop, inicio móvil, panel de consulta desktop y consulta móvil.

**Decisión:** Adoptar Stitch v4 para `/`, el overlay de consulta y `/reservar`. La autoridad se resuelve en este orden: capturas, `DESIGN.md` extraído y HTML auxiliar. El HTML exportado no se incorpora como arquitectura, script, CDN o documento monolítico.

**Consecuencia:** Stitch conserva valor histórico y continúa temporalmente en rutas internas y `/reservar`, pero deja de ser autoridad para `/`. Los tokens heredados permanecen aislados con `.public-shell`; `/admin` queda fuera del cambio.

## ADR-013 · Flujo de consulta responsive reutilizable

**Contexto:** El flujo anterior dividía disponibilidad y datos personales entre un diálogo de un paso y una página extensa. Stitch v4 requiere dos pasos reales con panel dividido en escritorio y bottom sheet en móvil.

**Decisión:** `BookingDialog` y `BookingFlow` sirven el mismo estado, validación y handoff tanto en overlays como en `/reservar`. El primer paso recopila estancia y el segundo contacto. Las fechas se muestran en `dd/mm/aaaa` y se normalizan a ISO internamente.

**Consecuencia:** Los CTA pueden abrir el overlay y `/reservar` permanece como acceso directo. No se añade persistencia, inventario ni Supabase. El botón final explica que la consulta no confirma una reserva.

## ADR-014 · Umbral como dirección exclusiva de la home

**Contexto:** Se aprobó el artefacto de Claude Design “Umbral - Página principal” para reemplazar la dirección anterior únicamente en `/`. El artefacto define composición, paleta, tipografía, narrativa, estados y movimiento, pero su HTML monolítico y `support.js` no son arquitectura de producción.

**Decisión:** Traducir Umbral a componentes React mantenibles bajo `src/components/public/umbral`, datos tipados en `src/mocks/umbral-home.ts` y estilos aislados en `src/styles/umbral.css`. La autoridad visual es `Umbral - Página principal.dc.html`; `Umbral - export.dc.html` y `support.js` son auxiliares. El índice, la consulta desktop y el bottom sheet móvil son estados de `/`, no rutas. Las animaciones aprobadas son parte obligatoria del sistema y disponen de variante `prefers-reduced-motion`.

**Consecuencia:** `PublicChrome` omite su header, footer y overlays heredados solo en `/`; las rutas internas y `/admin` permanecen intactas y diferidas. La home usa anclas `/#sede`, `/#habitaciones`, `/#coleccion` y `/#contacto`. Fotografías, marca, ubicación, tarifas, disponibilidad y WhatsApp continúan provisionales. La traducción mejora semántica, foco, trapping, Escape, scroll lock, targets, safe areas y estabilidad sin cambiar la intención visual.

**Estado posterior:** sustituida por ADR-015. Se conserva como registro histórico, pero sus componentes, CSS, mocks, tipos, assets y pruebas visuales ya no participan en runtime.

## ADR-015 · Pen y El registro como foundation oficial

**Contexto:** `design/casa-raiz-product.pen` redefine el producto alrededor de una colección con identidad permanente y aporta una gramática común para público y administración.

**Decisión:** Adoptar Pen como autoridad oficial. Cada propiedad recibe un número permanente que nunca se reutiliza; los estados son detectada, en estudio, negociación, en obra y abierta. La implementación consume tokens `--cr-*`, Fraunces e Inter, componentes bajo `src/components/casa-raiz`, tipos en `src/types/casa-raiz.ts`, mocks DEMO en `src/mocks/casa-raiz` e imágenes locales en `public/images/casa-raiz`.

**Consecuencia:** `/` es la primera vista completamente migrada y `/admin` ofrece únicamente el shell aprobado. `/casas/[slug]` y `/solicitar-estancia` explicitan el trabajo diferido sin simular funciones. Solo `001` es un concepto activo; `002`–`004` y todos los datos operativos continúan como DEMO. A1–A5, Supabase, autenticación, reservas, pagos y Airbnb quedan fuera de Fase 1.

## Decisiones abiertas

- **Pendiente de confirmar con la cliente:** marca, idioma y contenido definitivo.
- **Pendiente de confirmar con la cliente:** modelo de inventario y reserva.
- **Pendiente de confirmar con la cliente:** moneda, impuestos, pagos y jurisdicción.
- **Pendiente de confirmar con la cliente:** roles, permisos y flujos de aprobación.
- **Pendiente de confirmar con la cliente:** estrategia de CMS, medios e internacionalización.
- **Pendiente de confirmar con la cliente:** proveedor de despliegue, dominios y ambientes.
- **Pendiente de confirmar con la cliente:** fotografías definitivas, licencias, créditos y permisos de imagen.
- **Pendiente de confirmar con la cliente:** número real de WhatsApp, teléfono, correo y textos legales.
