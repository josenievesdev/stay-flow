# Roadmap

**Estado:** Propuesta inicial  
**Última actualización:** 2026-08-02

Las fases posteriores a la fundación dependen de descubrimiento con la cliente. No representan fechas ni compromisos cerrados.

## Fase 0 · Fundación frontend

**Estado:** Implementada en esta entrega

- Stack base y App Router.
- TypeScript estricto y tokens CSS.
- Sitio público multisede en cinco rutas con mocks.
- Consulta provisional validada y handoff a WhatsApp bloqueado en producción hasta confirmar el canal.
- Dashboard administrativo con mocks.
- Vitest y Playwright configurados.
- Documentación de producto, arquitectura, datos y seguridad.

## Fase 1 · Descubrimiento y definición

**Objetivo:** sustituir supuestos por reglas aprobadas.

- Taller de marca, contenido y audiencia.
- Levantamiento de inventario y operación actual.
- Definición de solicitudes, reservas y estados.
- Tarifas, impuestos, moneda y políticas.
- Roles, permisos, privacidad y jurisdicción.
- Mapa definitivo de integraciones.
- Pruebas de contenido y prototipo con el equipo.

**Pendiente de confirmar con la cliente:** participantes, calendario y entregables de descubrimiento.

## Fase 2 · Datos, identidad y tenancy

**Objetivo:** construir la plataforma segura mínima.

- Proyecto Supabase y ambientes separados.
- Migraciones iniciales para organización, sedes y membresías.
- Autenticación por invitación.
- Roles y asignación de sede.
- Políticas RLS y pruebas de aislamiento.
- Auditoría inicial y gestión de secretos.

**Criterio de salida:** ninguna ruta administrativa usa datos reales sin sesión y autorización verificadas.

## Fase 3 · Inventario, disponibilidad y precios

**Objetivo:** representar correctamente lo que se vende.

- Tipos, habitaciones y camas.
- Bloqueos y estados operativos.
- Planes tarifarios y tarifas por vigencia.
- Motor de disponibilidad transaccional.
- Calendario administrativo.
- Pruebas de solapamientos, zona horaria y concurrencia.

**Pendiente de confirmar con la cliente:** modelo de venta, restricciones y estrategia de precio.

## Fase 4 · Solicitudes y reservas

**Objetivo:** reemplazar el handoff provisional por un flujo persistente y operable, sin pagos si el negocio lo permite.

- Resultados de disponibilidad.
- Persistencia y procesamiento en servidor del formulario de solicitud o reserva.
- Cotización y snapshot de precio.
- Gestión administrativa de estados.
- Correos transaccionales.
- Modificación, cancelación y no-show.
- Historial y notas.

**Pendiente de confirmar con la cliente:** confirmación inmediata, retención y canales de comunicación.

## Fase 5 · Operación de estancia

**Objetivo:** apoyar el trabajo diario de la sede.

- Check-in y check-out.
- Asignación de habitación o cama.
- Limpieza, mantenimiento y bloqueos.
- Tareas, prioridades e incidencias.
- Perfil de huésped con minimización de datos.
- Reportes diarios básicos.

## Fase 6 · Contenido y lanzamiento público

**Objetivo:** reemplazar mocks y publicar contenido gestionable.

- Contenido por sede.
- Medios optimizados y textos alternativos.
- SEO técnico, sitemap, robots y Open Graph.
- Analítica consentida.
- Formulario de contacto real.
- Pruebas de accesibilidad, rendimiento y contenido.

## Fase 7 · Pagos e integraciones

**Objetivo:** incorporar canales externos solo cuando el núcleo sea estable.

- Proveedor de pagos y conciliación.
- Facturación según jurisdicción.
- Channel manager o conexión con OTAs.
- WhatsApp Business u otro canal aprobado.
- Webhooks idempotentes, reintentos y observabilidad.

**Pendiente de confirmar con la cliente:** proveedor, países, canales prioritarios y responsabilidades operativas.

## Fase 8 · Escala multisede

**Objetivo:** validar operación de nuevas propiedades.

- Alta guiada de sedes.
- Plantillas de configuración y contenido.
- Vista consolidada de organización.
- Reportes comparativos.
- Permisos de equipos regionales.
- Rendimiento y observabilidad a mayor volumen.

## Trabajo continuo

- Accesibilidad WCAG 2.2 AA propuesta.
- Seguridad, dependencias y respuesta a incidentes.
- Pruebas unitarias, integración y E2E.
- Rendimiento web y optimización de imágenes.
- Investigación con huéspedes y equipo operativo.
- Changelog, ADRs y documentación viva.
