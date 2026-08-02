---
name: "Casa Raíz Public Experience"
description: "Una colección de hostales narrada como una carta editorial de propiedades locales."
colors:
  forest: "#405B49"
  forest-deep: "#2F4537"
  clay: "#A85438"
  paper: "#F5F1E8"
  paper-light: "#FFFDF8"
  ink: "#1F241F"
  ink-muted: "#5E655E"
  sand: "#D9C7A8"
  line: "#DED8CD"
  danger: "#A74438"
  success: "#3F6F51"
typography:
  display:
    fontFamily: "Fraunces, Georgia, serif"
    fontSize: "clamp(2.75rem, 7vw, 6rem)"
    fontWeight: 550
    lineHeight: 0.95
    letterSpacing: "-0.035em"
  body:
    fontFamily: "Manrope, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 450
    lineHeight: 1.7
  label:
    fontFamily: "Manrope, Arial, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.12em"
rounded:
  control: "6px"
  surface: "14px"
  image: "18px"
  circular: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "32px"
  xl: "64px"
  section: "clamp(80px, 10vw, 152px)"
components:
  button-primary:
    backgroundColor: "{colors.forest}"
    textColor: "{colors.paper-light}"
    rounded: "{rounded.control}"
    padding: "14px 22px"
    height: "48px"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "13px 21px"
    height: "48px"
  booking-cta:
    backgroundColor: "{colors.clay}"
    textColor: "{colors.paper-light}"
    rounded: "{rounded.control}"
    padding: "14px 22px"
    height: "48px"
  input:
    backgroundColor: "{colors.paper-light}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "12px 14px"
    height: "52px"
---

# Design System: Casa Raíz

## Overview

**Creative North Star: "La carta de estancias"**

La colección se recorre como una experiencia servida por etapas: una apertura cinematográfica, una declaración precisa, propiedades presentadas como capítulos y un cierre que convierte interés en conversación directa. La referencia gastronómica determina el ritmo y la secuencia, no añade ilustraciones culinarias ni ornamentación temática.

La dirección rechaza la cuadrícula de marketplace y la página corporativa de misión/visión. La identidad vive en fotografía habitada, cambios de escala, folios de colección, superficies de color a página completa y una lectura que alterna intensidad con pausa.

**Key Characteristics:**

- Fotografía arquitectónica cálida con presencia humana real.
- Composición asimétrica y campos amplios, sin bento grids.
- Folios y capítulos únicamente cuando comunican el orden real de la colección.
- Controles precisos con esquinas moderadas; cápsulas reservadas para estados pequeños.
- Una sola secuencia de revelado de imágenes, respetando movimiento reducido.

## Colors

La paleta conserva el mundo natural aprobado, pero usa el verde y la arcilla como grandes campos narrativos en vez de pequeños acentos repetidos.

### Primary

- **Verde Casa:** fondo de marca, navegación, botones primarios y secciones de pausa.
- **Verde Umbral:** cierres, footer y estados presionados.

### Secondary

- **Arcilla de Señal:** CTA de reserva y folios activos; se oscureció respecto a la referencia inicial para sostener contraste AA con texto claro.
- **Arena de Material:** fondos de transición, detalles y estados suaves.

### Neutral

- **Papel Cálido:** lienzo principal.
- **Papel Claro:** campos de formulario y superficies que requieren máxima legibilidad.
- **Tinta Vegetal:** texto principal.
- **Tinta Suave:** texto secundario con contraste AA.
- **Línea Mineral:** divisores estructurales, nunca marcos alrededor de todo.

**The Field Rule.** Un color narrativo ocupa una región completa o no aparece; no se dispersan acentos sin función.

## Typography

**Display Font:** Fraunces, conservada por requisito explícito y utilizada con moderación en promesas, capítulos y cifras editoriales.  
**Body Font:** Manrope para navegación, formularios, lectura y datos.

**Character:** Fraunces aporta una voz humana y variable; Manrope mantiene precisión tecnológica sin enfriar la hospitalidad.

### Hierarchy

- **Display:** hasta 6rem, línea compacta y tracking nunca inferior a -0.04em; solo una tesis por escena.
- **Headline:** escala fluida de 2.2rem a 4.5rem para transiciones narrativas.
- **Title:** 1.25rem a 2rem para propiedades, habitaciones y contactos.
- **Body:** 1rem mínimo y medida de 65–72 caracteres.
- **Label:** 0.75rem mínimo, mayúsculas solo para datos breves y navegación de colección.

**The One Thesis Rule.** Cada sección tiene una única frase dominante; no repite eyebrow, título y párrafo con la misma plantilla.

## Layout

El sistema usa una retícula flexible de doce columnas en escritorio, composiciones específicas para tableta y una sola columna desde móvil cuando el contenido no gana significado al permanecer paralelo. El ancho de lectura nunca se confunde con el ancho fotográfico.

La página corporativa alterna escenas: imagen a sangre, manifiesto tipográfico, propiedad horizontal, capítulo fundador y relato sticky. Las páginas internas heredan el lenguaje, no la composición exacta. El espacio vertical cambia con la densidad del relato y evita alturas rígidas en contenido textual.

En móvil, el menú ocupa la pantalla completa y la disponibilidad se abre como panel inferior. Las acciones fijas respetan `safe-area`; ningún control flotante debe cubrir formulario, footer o contenido.

## Elevation & Depth

El sistema es plano por defecto. La profundidad proviene de superposición fotográfica, campos tonales y elementos que cruzan la retícula. Las sombras quedan reservadas para diálogos, paneles móviles y controles elevados durante interacción.

**The Flat Rest Rule.** Una superficie en reposo usa borde o sombra, nunca ambos.

## Shapes

Los controles usan esquinas de 6px, las superficies editoriales hasta 14px y las imágenes hasta 18px. Los círculos pertenecen a acciones iconográficas, marcadores y folios, no a todos los botones. Los recortes fotográficos pueden usar un único arco amplio como firma de capítulo.

## Components

### Buttons

- **PrimaryButton:** bloque verde compacto, esquina de 6px, contraste alto y desplazamiento de 1px en estado active.
- **SecondaryButton:** borde estructural, fondo transparente y relleno tonal en hover.
- **TextLink:** texto con línea animada y flecha opcional; no se encierra en una tarjeta.
- **CircularAction:** acción iconográfica de 44–52px con `aria-label` obligatorio.
- **BookingCTA:** arcilla, verbo específico y prioridad reservada a consultar disponibilidad.
- **Loading / Disabled:** conserva ancho, anuncia estado y no depende solo de opacidad.

### Cards / Containers

Las propiedades no usan tarjetas repetidas del mismo tamaño. La sede activa recibe fotografía y datos completos; la próxima apertura es un espacio editorial deliberadamente incompleto. Habitaciones pueden conservar tarjetas cuando facilitan comparación real.

### Inputs / Fields

Campos de 52px, etiqueta siempre visible, ayuda y error en el mismo bloque. El foco combina borde de alto contraste y outline externo. Checkbox y texto forman un único target táctil.

### Navigation

Es transparente únicamente sobre una escena con contraste garantizado. En móvil se convierte en diálogo de pantalla completa con cierre explícito y acciones separadas. En páginas internas mantiene el mismo vocabulario y enlaces de ruta, no anclas rotas.

### Collection Folio

Un folio indica sede activa, capítulo fundador o próxima apertura. Solo aparece cuando el orden dentro de la colección es información real.

## Do's and Don'ts

### Do:

- **Do** alternar fotografía, tipografía y superficie para crear ritmo de lectura.
- **Do** distinguir empresa, colección y propiedad mediante rutas y escala visual.
- **Do** mantener visibles los avisos de datos, precios e imágenes provisionales.
- **Do** usar interacción CSS moderna con contenido visible como estado inicial.

### Don't:

- **Don't** presentar sedes como resultados intercambiables de marketplace.
- **Don't** repetir la misma tarjeta, cápsula, eyebrow o grid en cada sección.
- **Don't** inventar ciudades, fechas, aperturas, precios, testimonios o capacidades.
- **Don't** usar gradientes decorativos, glassmorphism o movimiento continuo como sustituto de contenido.
