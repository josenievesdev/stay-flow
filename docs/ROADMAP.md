# Roadmap

**Estado:** Fase 1 Pen completada

**Última actualización:** 2026-08-11

Las fases posteriores dependen de descubrimiento y aprobación. No representan fechas ni compromisos cerrados.

## Fase 1 · Foundation Pen

**Estado:** Completada para revisión humana

- Pen adoptado como autoridad oficial.
- Tokens semánticos `--cr-*` y tipografías Fraunces/Inter.
- Primitivas UI, tipos de dominio y mocks Casa Raíz DEMO.
- Concepto El registro y numeración permanente de propiedades.
- `/` migrado a “Público · 01 La Colección”.
- Estados diferidos navegables para `/casas/[slug]` y `/solicitar-estancia`.
- Shell `/admin` con sidebar, selector, topbar y navegación aprobada.
- Umbral retirado del runtime y conservado solo como referencia histórica.
- Imágenes provisionales locales y sin proveedores temporales.
- Vitest, build y Playwright responsive de la foundation.
- Documentación de diseño, arquitectura y decisiones actualizada.

## Fase 2 · Superficies Pen

**Objetivo:** completar las superficies aprobadas sin incorporar todavía infraestructura real.

- Público · 02 Casa Raíz 001.
- Público · 03 Solicitud de estancia.
- A1 Hoy.
- A2 Disponibilidad.
- A3 Solicitudes.
- A4 Nueva propiedad.
- A5 La colección.
- Definir estados vacíos, carga, error y permisos de cada vista.
- Confirmar datos, copy, fotografías y canales antes de reemplazar DEMO.

**Criterio de salida:** las superficies usan la misma identidad de registro, no presentan datos ficticios como reales y no requieren duplicar la foundation.

## Fase 3 · Reglas y modelo operativo

**Objetivo:** sustituir supuestos por contratos aprobados.

- Inventario real de propiedades, habitaciones y camas.
- Ciclo de solicitudes y reservas.
- Disponibilidad, bloqueos, temporadas y tarifas.
- Huéspedes, equipo, limpieza y mantenimiento.
- Roles, permisos, privacidad, jurisdicción y auditoría.
- Estrategia de contenido, media y publicación.

## Fase 4 · Persistencia y acceso

**Objetivo:** incorporar infraestructura segura después de aprobar el modelo.

- Proyecto Supabase y ambientes separados.
- Migraciones y datos semilla no productivos.
- Autenticación por invitación.
- Membresías, roles y políticas RLS.
- Pruebas de aislamiento y gestión de secretos.
- Persistencia de solicitudes antes del handoff externo.

## Fase 5 · Reservas y operación

**Objetivo:** operar estancias reales con trazabilidad.

- Motor de disponibilidad transaccional.
- Cotización y snapshot de precio.
- Reservas, modificaciones, cancelaciones y no-show.
- Check-in, check-out y asignación.
- Limpieza, mantenimiento, tareas e incidencias.
- Comunicaciones transaccionales y reportes básicos.

## Fase 6 · Lanzamiento y contenido real

- Sustituir todos los mocks y activos DEMO aprobados.
- Fotografías licenciadas, recortes y textos alternativos finales.
- SEO, sitemap, robots y Open Graph.
- Analítica consentida y formularios productivos.
- Auditoría WCAG 2.2 AA, rendimiento, seguridad y contenido.

## Fase 7 · Pagos e integraciones

- Pagos y conciliación según jurisdicción.
- WhatsApp Business u otro canal aprobado.
- Channel manager o conexión con Airbnb/OTAs.
- Webhooks idempotentes, reintentos y observabilidad.

Estas integraciones no se incorporan antes de que inventario, disponibilidad y reservas sean estables.

## Trabajo continuo

- Accesibilidad, responsive y rendimiento.
- Seguridad y actualización de dependencias.
- Pruebas unitarias, integración y E2E enfocadas.
- Investigación con huéspedes y equipo operativo.
- Changelog, ADRs y documentación viva.
