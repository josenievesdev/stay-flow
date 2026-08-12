---
name: "Casa Raíz · El Registro"
description: "Foundation visual y de producto oficial derivada de Pen."
authority: "design/casa-raiz-product.pen"
colors:
  background: "#F2EEE6"
  surface: "#F8F6F1"
  surfaceAlt: "#E8E2D6"
  text: "#16150F"
  textMuted: "#6E685A"
  border: "#D5CDBC"
  accent: "#B8502E"
  moss: "#4A5A3C"
  sidebar: "#16150F"
typography:
  brand: "Fraunces variable"
  ui: "Inter variable"
geometry:
  radius: "2px en controles; pill solo para estados compactos"
  line: "1px"
  publicMax: "1440px"
  publicContent: "1312px"
  adminSidebar: "264px"
  adminTopbar: "74px"
---

# Casa Raíz · El Registro

## Autoridad

`design/casa-raiz-product.pen` es la única fuente de verdad visual y de producto. Ante cualquier diferencia entre código, documentación y Pen, **Pen gana**.

Umbral, Stitch, Claude Design y las primeras implementaciones públicas fueron eliminados del working tree. Su historia permanece en Git; no son referencias, dependencias ni fuentes de decisiones actuales.

## Mecanismo de producto

Cada propiedad recibe un número permanente con tres dígitos. Los números no se reutilizan. Los estados oficiales son Detectada, En estudio, Negociación, En obra y Abierta. El número y el estado conectan la colección pública, la consola, los tipos y la futura persistencia.

## Gramática visual

- Campos hueso, tinta oscura, reglas finas, terracota contenida y una sección de acción musgo.
- Fraunces lleva titulares y números; Inter lleva navegación, cuerpo, controles y operación.
- Controles rectangulares, radios cero y sombras solo cuando una capa temporal las necesite.
- Numeración, estados y filas expresan estructura real del producto; no decoran.
- La home alterna densidad editorial, registro oscuro, galería y CTA sin crear espacios vacíos gigantes.
- La consola es deliberadamente más densa y conserva el sidebar oscuro de 264 px.
- Móvil recompone el primer viewport: hero de 430 px, registro compacto y CTA inferior. No escala desktop mecánicamente.

## Tokens

Los componentes consumen roles `--cr-*` definidos en `src/styles/casa-raiz.css`. Los nombres de paleta de Pen son entradas de traducción, no APIs de componente. Fuentes y hexadecimales no aparecen en JSX.

## Verdad de datos

`001` representa solo el concepto de primera sede. Su ubicación, fechas, tarifas, capacidades, habitaciones, servicios y fotografías siguen pendientes. `002`–`004` y toda persona, porcentaje, reserva, solicitud, precio o dato operativo son DEMO y viven en `src/mocks/casa-raiz/`.

## Accesibilidad

Objetivo WCAG 2.2 AA: landmarks, un `h1`, skip link, foco visible, teclado, estados que no dependen del color, targets de 44 px, uso desde 320 px y reducción de movimiento.

## Alcance implementado

- `/`: reproducción de Público · 01 La Colección.
- `/casas/[slug]`: foundation separada de propiedad con mosaico, identidad y habitaciones DEMO.
- `/solicitar-estancia`: foundation del formulario Pen, todavía deshabilitada y sin persistencia.
- `/admin`: `AdminShell`, sidebar, property switcher, topbar y navegación Pen; A1–A5 siguen pendientes.
