---
name: "Casa Raíz · Umbral Home"
description: "Sistema oscuro, cálido y editorial aprobado exclusivamente para la página principal."
colors:
  background: "#0D0B08"
  surface: "#100D09"
  overlay: "#0B0906"
  text: "#E8E1D4"
  textMuted: "#A79C8C"
  accent: "#C4713D"
  whatsapp: "#1F7A45"
typography:
  display: "Newsreader 200–400"
  functional: "Instrument Sans 400–500"
geometry:
  radius: "2px"
  line: "1px"
  contentMax: "1180px"
  breakpoint: "900px"
---

# Casa Raíz · Umbral

## Authority

`docs/design-references/claude_umbral/extracted/Umbral - Página principal.dc.html` is the sole visual authority for `/`. `Umbral - export.dc.html` and `support.js` only clarify structure, state, and motion. Stitch remains historical context and does not contribute visual decisions to this surface.

## Scope

- Umbral currently applies only to `/`.
- `/sedes`, `/sedes/[slug]`, `/reservar`, `/contacto`, and `/admin` keep their existing implementation until separate work is approved.
- The home owns its header, index, booking dock, mobile sheet, fixed actions, and footer.
- The index and date consultation are UI states, never routes.

## Visual Grammar

- Near-black warm fields alternate between `#0D0B08` and `#100D09`.
- Cream typography, terracotta conversion, and a small green WhatsApp signal carry hierarchy.
- Newsreader supplies thin editorial display type; Instrument Sans handles navigation, data, and controls.
- Borders are 1 px, corners are 2 px, and controls stay rectangular.
- Photography is full-bleed, darkened, desaturated, and warmed; no card shadows or glossy effects.
- The 900 px breakpoint switches composition rather than compressing desktop.

## Motion Contract

- Hero veil, split-line title reveal, widening status, and delayed brand/navigation entry form one opening sequence.
- The desktop header changes depth after scrolling; progress follows the document.
- Reveals use staggered vertical movement and top-down photographic masks.
- The desktop booking bar expands vertically inside the hero; the mobile query rises as a bottom sheet.
- Desktop room panels expand on hover and keyboard focus; mobile rooms use horizontal scroll snap.
- WhatsApp uses a restrained square pulse.
- `prefers-reduced-motion` leaves every element in its final visible state and removes parallax and nonessential transitions.

## Product Truth

Brand, property, location, rates, photography, and WhatsApp are provisional. Consultation starts a conversation and never confirms availability or a reservation. No city, price, review, service, bed type, inventory count, or architectural history may be invented.

## Accessibility Floor

Use semantic controls, visible focus, 44 px touch targets, native modal dialogs, focus trapping, Escape, focus restoration, background scroll lock, internal sheet scrolling, safe areas, compensated anchors, and a complete reduced-motion variant.
