# Design System

**Estado:** Stitch v4 aprobado para la experiencia pública
**Última actualización:** 2026-08-02

## Dirección aprobada

La experiencia pública de Casa Raíz adopta la dirección **Warm Modernism** de Stitch v4: fotografía social de gran escala, superficies marfil, verde bosque como ancla, terracota para conversión y capas translúcidas únicamente cuando cumplen una función de navegación o disponibilidad.

La jerarquía de autoridad es:

1. Los cuatro `screen.png` aprobados de Stitch v4.
2. `docs/design-references/stitch_v4/extracted/stitch_casa_ra_z_digital_experience/casa_ra_z/DESIGN.md`.
3. Los `code.html` exportados, solo como referencia auxiliar de medidas, imágenes y estructura.
4. Este documento, que registra la traducción del diseño al producto y a sus requisitos técnicos.

El alcance aprobado comprende `/`, el diálogo de consulta responsive y `/reservar`. Las rutas administrativas conservan su sistema anterior y no heredan estos tokens mediante el scope `.public-shell`.

## Principios

1. La captura aprobada se reproduce; no se genera una nueva propuesta visual.
2. La fotografía muestra convivencia, habitaciones y vida local con luz natural.
3. La interfaz comunica una consulta de disponibilidad, nunca una reserva confirmada.
4. Los datos desconocidos se muestran como “por confirmar”; no se completan con ficción.
5. Manrope domina navegación, cuerpo, botones, datos y formularios.
6. Noto Serif funciona como acento en marca y títulos breves, nunca en controles.
7. La versión móvil recompone la experiencia: header plano, CTA de hero, carrusel y bottom sheet.
8. La profundidad procede de capas tonales, fotografía y blur funcional, no de sombras pesadas.

## Tokens públicos

Los valores viven en `src/styles/globals.css`, dentro de `.public-shell`, para evitar cambios indirectos en `/admin`.

| Token CSS | Valor | Uso |
| --- | --- | --- |
| `--background` | `#FFF8F5` | Lienzo público y formulario |
| `--surface` | `#FFFFFF` | Sede activa y tarjetas claras |
| `--surface-low` | `#FBF2ED` | Franja local, habitaciones y footer |
| `--surface-container` | `#F5ECE7` | Campos móviles y franja de indicadores |
| `--surface-high` | `#EFE6E2` | Hover y separación tonal |
| `--surface-highest` | `#E9E1DC` | Progreso y placeholders visuales |
| `--foreground` | `#1E1B18` | Texto principal |
| `--muted` | `#555C57` | Texto secundario con contraste reforzado |
| `--primary` | `#113425` | Acción, panel y campo verde profundo |
| `--primary-container` | `#294B3A` | CTA final móvil |
| `--on-primary-container` | `#B9DDC8` | Texto secundario sobre verde |
| `--accent` | `#984628` | Acción terracota y señal activa |
| `--border` | `#C1C8C2` | Divisores y controles |
| `--danger` | `#BA1A1A` | Validación |

La implementación prioriza los valores renderizados de las capturas y el frontmatter de Stitch frente a los colores contradictorios descritos en su prosa.

## Tipografía

| Familia | Uso público | Carga |
| --- | --- | --- |
| Manrope | Navegación, cuerpo, botones, etiquetas, precios, datos, ayudas, validación y formularios | `next/font/google` en el layout raíz |
| Noto Serif | Marca, hero, experiencia y CTA final | `next/font/google` en el layout público |
| Fraunces | Superficies heredadas fuera del alcance Stitch, incluida la base administrativa | `next/font/google` en el layout raíz |

Escala orientativa:

- Hero móvil: 32–36 px, máximo 4 líneas a 320 px.
- Hero escritorio: 44–48 px, título controlado y sin escala monumental.
- Títulos de sección: 28–32 px.
- Cuerpo: 14–18 px según densidad y viewport.
- Etiquetas funcionales: mínimo 11–12 px, con contraste AA.

## Layout

- Contenedor principal de escritorio: 1280 px.
- Contenido de sede, habitaciones y experiencia: 1152 px.
- Margen móvil: 20 px.
- Margen de escritorio: 64 px.
- Ritmo base: 4 px, con agrupaciones de 8, 16, 24 y 32 px.
- Breakpoint de composición de escritorio: 1024 px.
- Hero: hasta 90 svh en escritorio; adaptación de altura en móviles bajos para mantener el CTA visible.
- Reserva de escritorio: imagen y panel con objetivo 65/35; el panel conserva al menos 480 px en pantallas bajas.
- Reserva móvil: fondo fotográfico y sheet de 85 dvh, con esquinas superiores de 32 px.

## Componentes públicos

| Componente | Regla aprobada |
| --- | --- |
| `PublicHeader` | Barra marfil compacta en móvil; píldora translúcida flotante en escritorio |
| `MobileMenu` | Diálogo de pantalla completa, cierre explícito y targets de 44 px |
| `HomeHero` | Fotografía social a sangre, overlay de contraste y promesa breve |
| `AvailabilityBar` | Barra horizontal translúcida solo en escritorio |
| `CollectionStrip` | Mensaje e indicadores en escritorio; indicadores con scroll en móvil |
| `ActivePropertySection` | Datos desconocidos explícitos y fotografía adicional solo en móvil |
| `FeaturedRooms` | Tres tarjetas fotográficas en escritorio; carrusel scroll-snap en móvil |
| `LocalExperienceSection` | Composición 50/50 en escritorio y texto sobre imagen en móvil |
| `FinalBookingCTA` | Campo verde de ancho completo y acciones claras |
| `PublicFooter` | Cuatro columnas en escritorio; retícula compacta en móvil; contenido en español |
| `BookingDialog` | Misma experiencia reutilizada por overlay y `/reservar` |
| `BookingStepOne` | Sede, entrada, salida, huéspedes y tipología |
| `BookingStepTwo` | Contacto, mensaje, consentimiento, aviso y WhatsApp |

## Formularios y fechas

- Todos los controles funcionales usan Manrope.
- El formato visible es `dd/mm/aaaa` mediante un campo de texto numérico accesible.
- El valor se convierte a ISO solo para validación y construcción del mensaje.
- No se usa el placeholder de `input type="date"` para prometer un formato que depende del navegador.
- El primer error recibe foco y cada error permanece asociado a su control.
- El progreso anuncia “Paso 1 de 2” o “Paso 2 de 2”.
- En móvil, el contenido del sheet es desplazable y la acción permanece fija dentro del panel.
- En escritorio de poca altura, el cuerpo del panel se desplaza y la acción permanece visible.

## CTA fijo móvil

- El único texto es “Consultar fechas”.
- Respeta `env(safe-area-inset-bottom)`.
- No aparece sobre el hero, porque el CTA principal ya está visible.
- Se oculta al abrir menú o reserva.
- Se oculta antes de entrar al CTA final y al footer.
- El documento reserva espacio al final para evitar que la acción tape contenido.

## Accesibilidad

- Objetivo: WCAG 2.2 AA.
- Zoom del navegador sin restricciones.
- HTML semántico, skip link y jerarquía de headings.
- Foco visible global de 3 px.
- Objetivos táctiles mínimos de 44 px.
- Diálogos nativos con cierre por `Escape` y gestión de foco del navegador.
- Labels explícitos, errores inline, resumen de errores y `aria-live` para el resultado.
- Carrousel navegable con teclado y estado de posición anunciado.
- `prefers-reduced-motion` elimina animaciones y scroll suave.
- Selects con fondo y color explícitos para conservar legibilidad.

## Fotografía

Las imágenes actuales proceden del prototipo Stitch v4 y están centralizadas en `src/mocks/media.ts`. Son demostrativas, dependen temporalmente de `lh3.googleusercontent.com` y se sirven con `next/image` y `sizes` por composición.

Antes de producción deben sustituirse por fotografías reales con licencia, crédito, permisos de las personas retratadas y recortes aprobados. La dirección definitiva debe conservar una historia coherente de espacios comunes, habitaciones, viajeros, entorno y luz natural.

## Información provisional

- Casa Raíz y su descriptor siguen siendo marca provisional.
- La ubicación de Casa Raíz Centro está por confirmar.
- Tarifas, características, servicios, inventario y políticas están por confirmar.
- Las imágenes no representan una propiedad real confirmada.
- Teléfono, correo y WhatsApp son demostrativos.
- El número provisional de WhatsApp está bloqueado en producción.
- El formulario no guarda datos ni confirma una reserva.

## Viewports de aceptación

320 × 568, 360 × 800, 375 × 812, 390 × 844, 430 × 932, 768 × 1024, 1024 × 768, 1280 × 720, 1366 × 768 y 1440 × 900.
