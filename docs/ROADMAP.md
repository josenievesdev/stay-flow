# Roadmap

**Estado:** foundation Pen completada
**Última actualización:** 2026-08-11

Las fases posteriores dependen de descubrimiento y aprobación. No representan fechas cerradas.

## Fase 1 · Foundation Pen

**Estado:** completada

- Pen adoptado como autoridad única.
- Runtime visual anterior eliminado.
- El Registro, tipos y mocks compartidos.
- `/` reconstruida desde Público · 01.
- Foundations de `/casas/[slug]` y `/solicitar-estancia`.
- Shell `/admin` con navegación Pen.
- Imágenes locales y sin proveedores temporales.
- Verificación responsive, accesibilidad básica, unit tests y E2E.
- Documentación vigente.

## Fase 2 · Superficies Pen

- completar Público · 02 Casa Raíz 001;
- completar Público · 03 Solicitud de estancia;
- implementar A1 Hoy;
- implementar A2 Disponibilidad;
- implementar A3 Solicitudes;
- implementar A4 Nueva propiedad;
- implementar A5 La colección;
- diseñar estados vacíos, carga, error y permisos;
- reemplazar DEMO únicamente con datos aprobados.

## Fase 3 · Reglas y modelo

- inventario real de propiedades, habitaciones y camas;
- disponibilidad, bloqueos, temporadas y tarifas;
- ciclo de solicitudes y reservas;
- huéspedes, equipo, limpieza y mantenimiento;
- roles, permisos, privacidad, jurisdicción y auditoría;
- estrategia de contenido, media y publicación.

## Fase 4 · Persistencia y acceso

- Supabase y ambientes separados;
- migraciones y semillas no productivas;
- autenticación por invitación;
- memberships, asignación de propiedades y RLS;
- pruebas de aislamiento y gestión de secretos;
- persistencia de solicitudes con validación de servidor y antiabuso.

## Fase 5 · Operación

- motor transaccional de disponibilidad;
- cotización y snapshot de precio;
- reservas, cambios, cancelaciones y no-show;
- check-in, check-out y asignación;
- limpieza, mantenimiento, incidencias y auditoría.

## Fase 6 · Lanzamiento

- datos reales aprobados;
- fotografía licenciada y alt text final;
- SEO, sitemap, robots y Open Graph;
- formularios y canales productivos;
- auditoría WCAG 2.2 AA, rendimiento, seguridad y contenido.

## Fase 7 · Pagos e integraciones

- pagos y conciliación según jurisdicción;
- canal de mensajería aprobado;
- channel manager u OTAs;
- webhooks idempotentes, reintentos y observabilidad.

Estas integraciones no se incorporan antes de estabilizar inventario, disponibilidad y reservas.
