# Design System

**Estado:** Umbral aprobado exclusivamente para la página principal

**Última actualización:** 2026-08-05

## Dirección aprobada

La página `/` de Casa Raíz adopta **Umbral - Página principal** como dirección visual final: una experiencia oscura y cálida que presenta la primera casa como entrada a una colección, combina fotografía de profundidad contenida con tipografía editorial y convierte el interés en una consulta por conversación.

La jerarquía de autoridad es:

1. `docs/design-references/claude_umbral/extracted/Umbral - Página principal.dc.html`.
2. `Umbral - export.dc.html`, solo como referencia auxiliar de estructura e interacción.
3. `support.js`, solo para comprender estados y movimiento del artefacto.
4. Este documento y `DESIGN.md`, que registran su traducción técnica.

Las direcciones 01, 02, 03, Canvas y Stitch no son fuentes visuales para la home. Las rutas internas conservan temporalmente su implementación existente hasta que exista una dirección aprobada para ellas.

## Alcance

- Umbral aplica únicamente a `/`.
- La home contiene header, hero, consulta de fechas, introducción, sede activa, habitaciones, experiencia, crecimiento de colección, CTA final y footer.
- El índice, el dock desktop y el bottom sheet móvil son estados de la home, no rutas.
- La navegación de la home usa `/#sede`, `/#habitaciones`, `/#coleccion` y `/#contacto`.
- `/admin`, `/sedes`, `/sedes/[slug]`, `/reservar` y `/contacto` quedan fuera de este cambio.
- No se incorpora disponibilidad, reserva, persistencia, Supabase, autenticación ni integración externa.

## Principios

1. La referencia aprobada se reproduce; no se mezcla con la dirección anterior.
2. El hero actúa como umbral: fotografía a sangre, marca suspendida y titular en dos movimientos.
3. La consulta comunica intención y prepara WhatsApp; nunca confirma disponibilidad o reserva.
4. Las secciones alternan densidad, fotografía y silencio dentro de una misma gramática.
5. Newsreader es editorial; Instrument Sans es funcional.
6. Bordes de 1 px, radios de 2 px y rectángulos sustituyen cápsulas y tarjetas SaaS.
7. La composición móvil es propia: header compacto, índice completo, carrusel y bottom sheet.
8. Movimiento completo es el estado normal aprobado; reducción de movimiento es una variante accesible.

## Tokens Umbral

Los valores viven en `src/styles/umbral.css`, bajo `.umbral-home`, para no propagarse a páginas internas ni administración.

| Token CSS | Valor | Uso |
| --- | --- | --- |
| `--umbral-bg` | `#0D0B08` | Fondo principal y hero |
| `--umbral-surface` | `#100D09` | Sede, colección y sheet |
| `--umbral-overlay` | `#0B0906` | Índice de pantalla completa |
| `--umbral-text` | `#E8E1D4` | Texto y acciones claras |
| `--umbral-text-soft` | `#A79C8C` | Cuerpo secundario |
| `--umbral-text-muted` | `#8D8375` | Datos y metadatos |
| `--umbral-text-deep` | `#6B6156` | Señales decorativas de baja prioridad |
| `--umbral-accent` | `#C4713D` | Conversión, progreso y estado activo |
| `--umbral-whatsapp` | `#1F7A45` | Pulso cuadrado de WhatsApp |
| `--umbral-width` | `1180px` | Ancho máximo editorial |
| `--umbral-ease` | `cubic-bezier(.16,.84,.24,1)` | Movimiento principal |

## Tipografía

| Familia | Uso | Carga |
| --- | --- | --- |
| Newsreader variable | Marca, hero, títulos, nombres de habitación y cifras | `next/font/google` en `/` |
| Instrument Sans variable | Navegación, cuerpo, etiquetas, controles y datos | `next/font/google` en `/` |

Escala orientativa:

- Hero desktop: `clamp(64px, 6.4vw, 96px)`.
- Hero móvil: `clamp(36px, 11.8vw, 56px)`, conservando las dos líneas aprobadas.
- Títulos de sección: 30–66 px según jerarquía.
- Cuerpo: 13–16 px con medidas de 31–44 caracteres.
- Etiquetas: 8–11 px, mayúsculas y tracking de `0.14em–0.2em`.

## Layout

- Envolvente máxima: 1180 px.
- Gutter: `clamp(22px, 3.4vw, 52px)`.
- Breakpoint de composición: 900 px.
- Hero desktop: 100 svh y mínimo 600 px.
- Hero móvil: viewport disponible bajo el header, con mínimo adaptado para 320 × 568.
- Retículas de sede y colección colapsan sin `min-width` que provoque overflow.
- Habitaciones: paneles flex expansibles en desktop; tarjetas de 262 px con scroll snap en móvil.
- Sheet móvil: máximo del viewport dinámico, cuerpo con scroll interno y acción fuera del área desplazable.
- Acciones móviles: 70 px más safe area; desaparecen al alcanzar el footer.

## Componentes

| Componente | Regla aprobada |
| --- | --- |
| `UmbralHeader` | Sticky móvil; fijo y transparente a blur en desktop |
| `UmbralMenuOverlay` | Índice modal completo, variantes desktop y móvil |
| `UmbralHero` | Imagen a sangre, glow terracota, titular dividido y dock desktop |
| `UmbralBookingDock` | Fila de 76 px con expansión vertical dentro del hero |
| `UmbralBookingMobileSheet` | Consulta modal desde el borde inferior |
| `UmbralCollectionIntro` | Manifiesto breve y tres datos de colección |
| `UmbralActiveProperty` | Datos provisionales y mosaico fotográfico 1+2 |
| `UmbralRooms` | Expansión hover/foco en desktop y carrusel en móvil |
| `UmbralExperience` | Banda fotográfica a sangre con profundidad |
| `UmbralCollection` | Una sede activa y dos posiciones futuras sobrias |
| `UmbralFinalCta` | Consulta y WhatsApp en el ancla `#contacto` |
| `UmbralFooter` | Marca, cuatro anclas y aviso de no confirmación |

## Movimiento

El movimiento forma parte obligatoria de Umbral:

- velo inicial que descubre la página;
- entrada escalonada de marca, navegación, estado, titular y dock;
- revelación independiente de las dos líneas del hero;
- progreso de lectura de 2 px;
- header transparente que adquiere fondo, blur y hairline;
- parallax moderado en hero y experiencia;
- revelaciones verticales escalonadas y máscaras fotográficas de arriba hacia abajo;
- apertura y cierre del índice;
- expansión vertical del dock;
- desplazamiento del bottom sheet;
- expansión de habitación en hover y foco;
- inversiones de fondo, línea y texto en controles;
- pulso cuadrado de WhatsApp.

`prefers-reduced-motion` elimina parallax, duraciones y pulsos, mantiene todas las piezas visibles en su estado final y no deja un velo opaco sobre la página.

## Botones y estados

- Forma rectangular con radio de 2 px.
- Altura táctil mínima de 44 px.
- Bordes de 1 px o fondos sólidos según jerarquía.
- Hover aumenta contraste mediante inversión o cambio de línea.
- `focus-visible` usa contorno terracota de 2 px y offset de 3 px.
- `active` conserva legibilidad y no depende solo de movimiento.
- WhatsApp queda deshabilitado con explicación en producción mientras el número sea provisional.

## Accesibilidad

- Objetivo WCAG 2.2 AA.
- HTML semántico y skip link.
- `<dialog>.showModal()` para índice y consulta móvil.
- Trapping explícito, restauración de foco, cierre con Escape y fondo `inert`.
- Bloqueo de scroll mientras existe un modal móvil.
- Estado de pasos de fechas anunciado con `aria-live`.
- Selecciones de fecha y habitación exponen `aria-pressed`.
- Carrusel navegable con flechas.
- Targets mínimos de 44 px y safe areas.
- Anclas con compensación para el header.

## Fotografía

La referencia de Claude Design contiene placeholders y no aporta fotografías. Las imágenes actuales son provisionales, viven en `src/mocks/umbral-home.ts`, usan `next/image`, dimensiones o `fill`, `sizes`, blur placeholder y recorte centralizado.

El tratamiento Umbral reduce saturación y luminosidad, aumenta contraste, calienta la imagen y añade overlays narrativos. Antes de producción debe sustituirse todo material por fotografías reales con licencia, créditos, permisos y recortes aprobados.

## Información provisional

- Casa Raíz y Colección de hostales siguen siendo provisionales.
- Casa Raíz Centro y su ubicación están por confirmar.
- Tarifas, características, disponibilidad e inventario están por confirmar.
- No se publican ciudad, barrio, reseñas, calificaciones, servicios, camas, horarios ni historia arquitectónica inventados.
- Las fotografías no representan una sede confirmada.
- El número de WhatsApp es provisional y se bloquea en producción.

## Viewports de aceptación

320 × 568, 360 × 800, 375 × 812, 390 × 844, 430 × 932, 768 × 1024, 1024 × 768, 1280 × 720, 1366 × 768 y 1440 × 900.
