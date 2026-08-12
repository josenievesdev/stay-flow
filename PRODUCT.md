# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- Personas viajeras que quieren entender la colección, descubrir una casa e iniciar una solicitud directa.
- Equipos que, en fases posteriores, operarán una o más propiedades desde la consola.

## Product Purpose

Presentar y operar Casa Raíz como una colección numerada de propiedades con historia. La experiencia debe explicar desde el primer día que una casa pertenece a un registro capaz de crecer sin borrar la identidad local de cada sede.

## Product Mechanism

**El Registro** asigna a cada propiedad un número permanente y no reutilizable: `001`, `002`, `003`, `004` y siguientes. Los estados son Detectada, En estudio, Negociación, En obra y Abierta.

## Current Capabilities

- Colección pública completa en `/`.
- Ficha base separada en `/casas/[slug]`.
- Flujo base, deshabilitado y no persistente en `/solicitar-estancia`.
- Shell administrativo en `/admin`.
- Tipos y mocks compartidos para registro, propiedades, habitaciones y futura operación.

## Constraints

- Next.js App Router, React 19, TypeScript estricto y npm.
- Server Components por defecto; cliente solo para interacción real.
- Sin Supabase, autenticación, pagos, disponibilidad, reservas reales ni sincronización externa.
- Sin canal de WhatsApp, correo o teléfono productivo implementado.
- Marca, ubicación, moneda, tarifas, inventario, políticas y fotografía siguen pendientes de aprobación.
- Los formularios no envían ni guardan datos hasta disponer de privacidad, validación de servidor y persistencia aprobadas.

## Brand Commitments

- Nombre provisional: Casa Raíz.
- Voz cercana, concreta y editorial.
- Identidad oficial de Pen: hueso, tinta, terracota, musgo, Fraunces e Inter.
- La colección precede al inventario; cada propiedad es un capítulo local, no un artículo de marketplace.

## Evidence

- Autoridad visual y de producto: `design/casa-raiz-product.pen`.
- Documentación de producto, negocio, seguridad y arquitectura en `docs/`.
- No existen testimonios, cifras comerciales, datos operativos ni fotografías propias confirmadas; no deben fabricarse.

## Product Principles

1. El registro y el número permanente son la identidad común.
2. Toda acción de estancia representa una solicitud, nunca una confirmación.
3. Lo desconocido permanece marcado como DEMO o provisional y aislado en mocks.
4. Público y consola comparten semántica, no densidad.
5. Persistencia y canales externos solo se incorporan después de aprobar reglas, privacidad y seguridad.

## Accessibility & Inclusion

- Objetivo WCAG 2.2 AA.
- Navegación por teclado, foco visible, targets de 44 px y zoom sin restricciones.
- Labels, mensajes asociados y estados con texto.
- `prefers-reduced-motion` y uso desde 320 px.
