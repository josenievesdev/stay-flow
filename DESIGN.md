---
name: "Casa Raíz · El Registro"
description: "Sistema visual y de producto oficial derivado de la propuesta Pen."
authority: "design/casa-raiz-product.pen"
colors:
  background: "#F2EEE6"
  surface: "#F8F6F1"
  surfaceMuted: "#E8E2D6"
  text: "#16150F"
  textMuted: "#6E685A"
  border: "#D5CDBC"
  accent: "#B8502E"
  onAccent: "#FFFFFF"
  sidebar: "#16150F"
typography:
  brand: "Fraunces variable"
  ui: "Inter variable"
geometry:
  radius: "0px; pills only for compact statuses"
  line: "1px"
  publicMax: "1440px"
  adminSidebar: "264px"
---

# Casa Raíz · El Registro

## Authority

The Casa Raíz Pen product file is the official visual and product authority. Umbral and Stitch are historical references only and do not contribute runtime decisions to migrated surfaces.

## Product Mechanism

Every property receives a permanent, zero-padded registry number: `001`, `002`, `003`, and onward. Numbers are never reused. The public collection and administrative console share the same property identity and lifecycle: detected, under study, negotiation, renovation, and open.

## Visual Grammar

- Warm light fields, dark ink, fine rules, restrained terracotta, and an approved near-black administrative sidebar.
- Fraunces carries brand statements and registry numbers; Inter carries navigation, controls, operational data, and body copy.
- Controls are rectangular, borders are one pixel, and shadows are reserved for temporary overlays.
- Registry numbers, status language, and row structures communicate product state rather than decorate the page.
- Public pages are spacious and narrative; the console is denser and task-oriented while sharing tokens and status semantics.
- Mobile recomposes reading order and navigation. It is not a mechanically compressed desktop canvas.

## Semantic Tokens

All migrated components consume `--cr-*` variables. Raw Pen palette names such as bone, clay, and moss are translation inputs, never component APIs. Palette changes must be possible without editing component markup.

The Phase 1 implementation defines background, surface, muted surface, text, muted text, border, accent, success, warning, danger, info, sidebar, sidebar text, sidebar muted, brand font, and UI font roles in `src/styles/casa-raiz.css`.

## Product Truth

Only property `001` represents the active founding property concept. Its location, rates, capacities, rooms, services, photography, and operational details remain provisional. Properties `002` onward and all people, metrics, dates, prices, reservations, and operational states in the console are explicitly demonstrative mocks.

## Accessibility Floor

Target WCAG 2.2 AA, semantic landmarks, visible focus, keyboard navigation, real labels, status text in addition to color, touch targets of at least 44 pixels, usable layouts from 320 pixels, and a complete `prefers-reduced-motion` path.

## Migration Scope

Phase 1 completes the public collection at `/`, provides explicit deferred states for `/casas/[slug]` and `/solicitar-estancia`, and establishes the administrative shell. Detailed property, stay-request, and console A1-A5 experiences remain Phase 2 work.

## Implementation Status

- `/` is the first fully migrated Pen surface.
- `/admin` uses the approved Pen sidebar, property selector, topbar, navigation groups, and an honest empty state rather than simulated operations.
- Current Casa Raíz media, properties, rooms, people, rates, availability, requests, and reservations are DEMO or provisional as marked in their mocks.
- Umbral components, styles, mocks, runtime types, local assets, and visual-only tests were removed after the Pen home became active. Historical design references and changelog records remain archived.
