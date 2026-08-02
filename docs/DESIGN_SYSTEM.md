# Design System

**Estado:** Base visual inicial  
**Última actualización:** 2026-08-02

## Concepto

**La carta de estancias: hospitalidad editorial, cálida y contemporánea.**

La experiencia pública combina fotografía amplia, composición asimétrica, tipografía con carácter y superficies naturales. El panel conserva la misma identidad mediante color y tipografía, pero reduce escala, espacio y ornamento para priorizar lectura operativa.

## Principios visuales

1. La fotografía muestra atmósfera y vida, no solo inventario.
2. La jerarquía editorial guía sin desplazar la acción de disponibilidad.
3. Los tonos naturales sustituyen el blanco corporativo y el negro absoluto.
4. Las formas suaves comunican cercanía; la retícula y los bordes aportan precisión.
5. Cada pantalla debe sentirse propia de la marca, no una imitación de Airbnb.

## Tokens de color

Todos los valores viven en `src/styles/globals.css`. Los componentes usan nombres semánticos y no valores hexadecimales.

| Token CSS | Valor inicial | Uso |
| --- | --- | --- |
| `--background` | `#F5F1E8` | Fondo principal |
| `--surface` | `#FFFDF8` | Tarjetas y superficies elevadas |
| `--foreground` | `#1F241F` | Texto principal |
| `--muted` | `#5E655E` | Texto secundario con contraste AA |
| `--primary` | `#405B49` | Marca y acción principal |
| `--primary-strong` | `#2F4537` | Fondos profundos y hover |
| `--accent` | `#A85438` | Énfasis editorial y CTA con contraste AA |
| `--sand` | `#D9C7A8` | Superficie cálida y detalle |
| `--border` | `#DED8CD` | Divisores y contornos |
| `--danger` | `#A74438` | Error o bloqueo |
| `--success` | `#3F6F51` | Éxito o disponibilidad |

El token visual de advertencia combina `sand` y `primary-strong`; no se añadió un color arbitrario.

## Tipografía

| Familia | Uso | Carga |
| --- | --- | --- |
| Fraunces | Títulos editoriales, cifras destacadas y nombre de marca | `next/font/google` |
| Manrope | Navegación, cuerpo, formularios y panel | `next/font/google` |

- Los tamaños principales usan `clamp()` para evitar saltos abruptos.
- Los títulos mantienen líneas compactas y tracking levemente negativo.
- Etiquetas operativas usan mayúsculas pequeñas con tracking amplio.

## Espaciado y contenedores

- Unidad base orientativa: 4 px.
- Contenedor máximo: 1440 px (`90rem`).
- Márgenes laterales: 20 px móvil, 32 px tablet y 48 px escritorio.
- Secciones públicas: 80 px móvil, 96 px tablet y 120 px escritorio.
- Dashboard: densidad de 10 a 32 px según jerarquía.

## Forma y elevación

- Botones principales: radio de 6 px y altura mínima de 48 px.
- Controles: radio de 6 px y altura mínima de 48 px.
- Superficies editoriales: radio de hasta 14 px; las cápsulas se reservan para estados breves.
- Imágenes editoriales: radio de hasta 18 px y composiciones no uniformes.
- Sombras: tokens `shadow-soft` y `shadow-floating`, derivados del color de texto.

## Componentes base

| Componente | Criterio |
| --- | --- |
| `Button` | Variantes semánticas, mínimo táctil y foco visible |
| `Input` | Etiqueta asociada, superficie clara y estado focus |
| `Select` | Etiqueta asociada y apariencia consistente |
| `StatusBadge` | Estado comunicado por texto y color |
| `SectionHeading` | Jerarquía editorial reusable |
| `PublicChrome` | Header, menú móvil y consulta en diálogos separados |
| `BookingPanel` | Sede, fechas, huéspedes y paso a consulta sin prometer inventario |
| `InquiryForm` | Validación accesible y handoff provisional a WhatsApp |
| `RoomCard` | Fotografía, capacidad, características y tarifa demostrativa |
| `DashboardMetric` | Lectura rápida en alta y baja densidad |

## Responsive

Viewports de aceptación inicial:

| Ancho × alto | Categoría |
| --- | --- |
| 320 × 568 | Móvil mínimo |
| 360 × 800 | Móvil estrecho |
| 375 × 812 | Móvil compacto |
| 390 × 844 | Móvil |
| 430 × 932 | Móvil amplio |
| 768 × 1024 | Tablet vertical |
| 1024 × 768 | Tablet horizontal |
| 1280 × 720 | Escritorio de poca altura |
| 1366 × 768 | Escritorio estándar |
| 1440 × 900 | Escritorio amplio |

Reglas:

- No se permite desbordamiento horizontal del documento.
- La consulta debe permanecer visible o accesible en el primer pantallazo.
- El hero ajusta tipografía y ritmo en pantallas bajas para conservar su acción principal.
- El menú móvil ocupa la pantalla y la consulta se presenta como panel inferior.
- El dashboard pasa de sidebar a menú compacto en móvil.
- La cuadrícula semanal se envuelve en móvil en vez de forzar scroll horizontal.

## Accesibilidad

- HTML semántico con landmarks, encabezados y listas.
- `lang="es"` en el documento.
- Etiquetas explícitas para campos y selectores.
- Foco global de 3 px con el token `accent`.
- Objetivos táctiles de al menos 44 px en controles principales.
- Texto para acompañar estados; el color no es el único indicador.
- Soporte para `prefers-reduced-motion`.
- `alt` descriptivo centralizado para todas las imágenes.

## Fotografía

Las imágenes actuales proceden de Unsplash, están centralizadas en `src/mocks/company.ts` y `src/mocks/properties.ts`, y son reemplazables. Deben sustituirse por fotografía propia antes de producción.

**Pendiente de confirmar con la cliente:** dirección fotográfica, permisos de uso, personas retratadas y banco definitivo de imágenes.

## Pendientes de validación

- **Pendiente de confirmar con la cliente:** nombre, logotipo y manual de marca.
- **Pendiente de confirmar con la cliente:** contraste y aceptación final de la paleta.
- **Pendiente de confirmar con la cliente:** escala tipográfica y tono editorial con contenido real.
- **Pendiente de confirmar con la cliente:** variantes de componentes necesarias para reservas y operación.
- **Pendiente de confirmar con la cliente:** requisitos WCAG contractuales; se propone WCAG 2.2 AA como objetivo.
