# Business Rules

**Estado:** Borrador conceptual con guardas de interfaz provisionales  
**Última actualización:** 2026-08-11

## Principio de interpretación

Solo se consideran confirmadas las restricciones expresas del encargo inicial. Las reglas marcadas como **Pendiente de confirmar con la cliente** son hipótesis de diseño y no deben convertirse en validaciones, tablas o automatizaciones sin una sesión de descubrimiento.

## Reglas confirmadas

1. Existe una organización que inicia con una sola propiedad.
2. La arquitectura debe permitir múltiples propiedades dentro de esa organización.
3. El sitio público y el panel administrativo pertenecen a la misma plataforma.
4. Esta fase no procesa reservas, disponibilidad, pagos ni autenticación reales.
5. No se sincroniza inventario con Airbnb ni con otros canales en esta fase.
6. Cada propiedad recibe un número permanente de tres dígitos dentro de El Registro.
7. Un número asignado no se reutiliza, aunque la propiedad cambie de estado o se archive.
8. Los estados oficiales son Detectada, En estudio, Negociación, En obra y Abierta.

## Organización y sedes

- Una propiedad debe pertenecer a una organización.
- Los datos operativos deberán incluir `organization_id` y `property_id` cuando corresponda.
- El selector de sede deberá limitar la información al contexto elegido.
- **Pendiente de confirmar con la cliente:** si una cuenta podrá pertenecer a más de una organización.
- **Pendiente de confirmar con la cliente:** qué configuraciones se heredan desde la organización y cuáles se definen por sede.
- **Pendiente de confirmar con la cliente:** zonas horarias, idiomas y monedas por sede.

## Habitaciones e inventario

- El modelo futuro deberá diferenciar tipo de habitación, habitación física y unidad vendible cuando existan camas individuales.
- Un alojamiento privado podría venderse por habitación; uno compartido podría venderse por cama.
- Los bloqueos operativos no deben eliminar inventario histórico.
- **Pendiente de confirmar con la cliente:** si se venden camas, habitaciones completas o ambas.
- **Pendiente de confirmar con la cliente:** capacidades, asignación de camas, categorías y numeración real.
- **Pendiente de confirmar con la cliente:** estados operativos necesarios, por ejemplo limpieza, mantenimiento o inspección.

## Disponibilidad

- La salida debe ser posterior a la entrada.
- Toda consulta debe indicar al menos una persona huésped.
- La foundation actual no valida ni envía fechas: el formulario permanece deshabilitado hasta aprobar reglas y persistencia.
- La disponibilidad futura deberá calcularse dentro de una sede y una zona horaria definidas.
- **Pendiente de confirmar con la cliente:** hora de corte de inventario, estadía mínima, estadía máxima y anticipación mínima.
- **Pendiente de confirmar con la cliente:** tratamiento de sobreventa, cupos de seguridad y reservas grupales.
- **Pendiente de confirmar con la cliente:** reglas para bloqueos, mantenimiento y uso interno.

## Tarifas e impuestos

- Los valores mostrados actualmente son datos simulados y no constituyen una oferta.
- Una tarifa futura deberá identificar moneda, vigencia, unidad vendible y plan tarifario.
- Los importes históricos no deben cambiar cuando se edite una tarifa futura.
- **Pendiente de confirmar con la cliente:** moneda base y posibilidad de múltiples monedas.
- **Pendiente de confirmar con la cliente:** impuestos, tasas locales, depósitos y cargos adicionales.
- **Pendiente de confirmar con la cliente:** temporadas, promociones, descuentos y tarifas no reembolsables.
- **Pendiente de confirmar con la cliente:** redondeo, conversión y presentación de precios.

## Solicitudes y reservas

Pen usa solicitudes como concepto previo a una reserva confirmada. El ciclo definitivo todavía no está aprobado.

La foundation pública no crea solicitudes, no recoge datos y no abre canales externos. `/solicitar-estancia` muestra la arquitectura prevista con controles deshabilitados y declara que una solicitud futura no confirmará disponibilidad ni reserva.

### Ciclo provisional

`nueva → en revisión → cotizada → confirmada → en estancia → completada`

Estados alternativos provisionales: `vencida`, `rechazada`, `cancelada`, `no_show`.

- **Pendiente de confirmar con la cliente:** si toda consulta crea una solicitud o si una reserva puede confirmarse inmediatamente.
- **Pendiente de confirmar con la cliente:** duración de una retención de inventario.
- **Pendiente de confirmar con la cliente:** numeración y formato de referencias.
- **Pendiente de confirmar con la cliente:** políticas de modificación, cancelación, reembolso y no presentación.
- **Pendiente de confirmar con la cliente:** flujo de reservas grupales y menores de edad.

## Huéspedes y estancia

- Una reserva futura podrá tener una persona principal y acompañantes.
- La información personal debe limitarse a lo necesario para operación y obligaciones legales.
- **Pendiente de confirmar con la cliente:** datos obligatorios antes de confirmar y al hacer check-in.
- **Pendiente de confirmar con la cliente:** requisitos legales de identificación y reporte de viajeros.
- **Pendiente de confirmar con la cliente:** horarios de check-in y check-out, llegadas tardías y early check-in.
- **Pendiente de confirmar con la cliente:** normas de edad, mascotas, visitantes y convivencia.

## Contenido público

- Cada sede deberá poder tener contenido, fotografías, servicios y datos de ubicación propios.
- La publicación deberá separar borradores de contenido visible cuando se implemente un CMS.
- **Pendiente de confirmar con la cliente:** quién aprueba contenido y si se necesita historial de versiones.
- **Pendiente de confirmar con la cliente:** idiomas, traducciones y política de contenido generado por huéspedes.

## Operación y auditoría

- Los cambios sensibles futuros deberán guardar actor, fecha, sede y valor anterior/nuevo.
- El historial operativo no deberá borrarse al archivar una habitación o usuario.
- **Pendiente de confirmar con la cliente:** tareas, turnos, limpieza, mantenimiento y responsables requeridos.
- **Pendiente de confirmar con la cliente:** reportes diarios, cierres de caja y métricas de ocupación oficiales.
