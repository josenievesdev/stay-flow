---
name: "Casa Raíz · Stitch v4 Public Experience"
description: "Warm Modernism para una colección contemporánea de hostales con consulta directa."
colors:
  surface: "#FFF8F5"
  surface-low: "#FBF2ED"
  surface-container: "#F5ECE7"
  surface-high: "#EFE6E2"
  surface-highest: "#E9E1DC"
  ink: "#1E1B18"
  ink-muted: "#555C57"
  forest: "#113425"
  forest-container: "#294B3A"
  terracotta: "#984628"
  line: "#C1C8C2"
typography:
  display:
    fontFamily: "Noto Serif, Georgia, serif"
    fontSize: "clamp(2rem, 3.75vw, 3rem)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Manrope, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  control: "8px"
  card: "12px"
  image: "16px"
  sheet: "32px"
  pill: "999px"
spacing:
  unit: "4px"
  mobile-margin: "20px"
  desktop-margin: "64px"
  content-max: "1152px"
  shell-max: "1280px"
---

# Casa Raíz Public Design

## North Star

Stitch v4 es la dirección visual aprobada para la experiencia pública. La página presenta una casa social y habitada, permite comparar tres tipos de habitación y convierte el interés en una consulta directa sin prometer disponibilidad ni una reserva confirmada.

## Authority

Las capturas aprobadas mandan sobre este documento. El `DESIGN.md` extraído de Stitch define tokens y el HTML exportado solo ayuda a interpretar medidas, estructura y fotografía. Ninguna limitación o error accesible del export se reproduce si perjudica uso, contraste, adaptación o semántica.

## Visual Grammar

- Fotografía común a sangre en el hero y el panel desktop.
- Marfil cálido como lienzo, blanco para la sede y capas crema para transiciones.
- Verde profundo para estructura y CTA; terracota para conversión prioritaria en escritorio.
- Noto Serif solo en marca y títulos seleccionados.
- Manrope en toda información funcional, incluidos formularios.
- Header móvil plano y header desktop en píldora translúcida funcional.
- Tarjetas fotográficas verticales en escritorio y tarjetas horizontales scroll-snap en móvil.
- Bottom sheet móvil al 85% del viewport con safe areas y acción interna fija.

## Product Truth

- Marca, sede, medios, ubicación, tarifas, características y contacto son provisionales.
- No se inventan ciudades, barrios, precios, calificaciones, reseñas, servicios, camas o capacidades.
- “Consultar fechas” inicia una conversación; no confirma ni bloquea inventario.
- WhatsApp no guarda datos y el número provisional falla en producción.
- `/admin` mantiene su sistema visual y funcional actual.

## Accessibility Floor

WCAG 2.2 AA como objetivo, zoom libre, foco visible, controles táctiles de 44 px, labels asociados, errores con recuperación, diálogos nativos, contenido desplazable, contraste reforzado y movimiento reducido.
