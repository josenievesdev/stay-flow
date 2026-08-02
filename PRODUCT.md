# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- Personas viajeras que quieren descubrir una ciudad desde una propiedad con identidad local, comparar opciones y realizar una consulta directa.
- Equipos de recepción y gestión que, en fases posteriores, operarán una o más sedes desde el panel administrativo.

## Product Purpose

Presentar y operar una colección contemporánea de hostales. La plataforma empieza con una sede fundadora, pero debe explicar desde el primer día que pertenece a una empresa capaz de transformar y administrar múltiples propiedades.

El éxito de la experiencia pública consiste en que una persona entienda la filosofía de la colección, descubra la sede adecuada y pueda iniciar una consulta directa sin confundir el sitio con un marketplace ni con una reserva confirmada.

## Positioning

La empresa convierte propiedades con historia en lugares para quedarse, encontrarse y descubrir cada ciudad desde adentro. Cada sede conserva identidad propia y comparte una misma forma cercana de recibir.

## Operating Context

- Descubrimiento público de la empresa, la colección y cada sede.
- Consulta general o contextual de una estancia.
- Contacto directo por WhatsApp a partir de un mensaje estructurado.
- Operación administrativa provisional separada en `/admin`.
- Evolución futura hacia inventario, disponibilidad, solicitudes y reservas persistentes.

## Capabilities and Constraints

- Next.js App Router, React 19, TypeScript estricto, Tailwind CSS y npm.
- Server Components por defecto; Client Components únicamente para interacción necesaria.
- Rutas públicas: `/`, `/sedes`, `/sedes/[slug]`, `/reservar` y `/contacto`.
- Una sede activa y un espacio de próxima apertura sin ciudad, precio ni fecha inventados.
- Formulario provisional que valida, construye un mensaje y abre WhatsApp sin guardar datos.
- Sin Supabase, autenticación, pagos, reservas reales ni sincronización externa en esta fase.
- El número de WhatsApp es provisional y debe quedar bloqueado en producción mientras no sea reemplazado.
- Nombre, ubicación, moneda, tarifas, inventario, políticas y fotografías permanecen pendientes de confirmar con la cliente.

## Brand Commitments

- Nombre provisional: Casa Raíz.
- Concepto: una colección contemporánea de hostales con identidad local.
- Voz cercana, concreta y editorial; evita misión/visión corporativa, lujo artificial y textos vacíos.
- Mantener provisionalmente crema, verde y terracota, junto con Fraunces y Manrope.
- La identidad empresarial se comunica mediante narrativa, colección, filosofía de hospitalidad y dirección visual.

## Evidence on Hand

- Documentación de producto y arquitectura en `docs/`.
- Una implementación pública previa enfocada en una sola propiedad.
- Mocks e imágenes de Unsplash claramente provisionales.
- No existen testimonios, cifras de demanda, ubicaciones aprobadas, fotografías propias, precios confirmados ni pruebas comerciales; no deben fabricarse.

## Product Principles

1. La colección precede al inventario: primero se entiende la empresa, después cada sede.
2. Cada propiedad es un capítulo local, no un artículo intercambiable de marketplace.
3. Toda acción de disponibilidad debe explicar que inicia una consulta, no una reserva confirmada.
4. Los datos desconocidos permanecen visibles como provisionales y aislados en mocks.
5. La futura persistencia de solicitudes debe poder incorporarse antes de abrir WhatsApp sin rehacer el formulario.

## Accessibility & Inclusion

- Objetivo propuesto: WCAG 2.2 AA.
- Navegación completa por teclado, foco visible, targets táctiles mínimos de 44 px y zoom sin restricciones.
- Formularios con etiquetas, errores asociados, resumen accesible y estados anunciados.
- Movimiento moderado con alternativa para `prefers-reduced-motion`.
- Diseño usable desde 320 px, con atención específica a móvil y tableta.
