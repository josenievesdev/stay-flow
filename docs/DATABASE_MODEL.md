# Database Model

**Estado:** Modelo conceptual, sin base de datos implementada  
**Última actualización:** 2026-08-11

## Alcance

Este documento prepara una futura implementación en PostgreSQL/Supabase. No existen migraciones, tablas, clientes ni consultas en el proyecto actual. Los nombres y relaciones son propuestas que deben validarse antes de crear el esquema.

## Principios

1. La organización es el límite principal de tenancy.
2. La propiedad es el contexto operativo más frecuente.
3. Los identificadores serán opacos, preferentemente UUID.
4. Fechas de estancia se modelarán como fechas locales; eventos y auditoría como timestamps con zona horaria.
5. Tarifas, reservas y asignaciones deben conservar historia.
6. Archivar sustituye a eliminar cuando exista relación histórica.
7. Toda tabla expuesta deberá tener Row Level Security.
8. El identificador interno será opaco; `registry_number` será la identidad pública permanente.
9. `registry_number` no se reutiliza después de archivo, cierre o descarte.

## Relación conceptual

```mermaid
erDiagram
  ORGANIZATION ||--o{ PROPERTY : owns
  ORGANIZATION ||--o{ MEMBERSHIP : grants
  PROFILE ||--o{ MEMBERSHIP : has
  PROPERTY ||--o{ ROOM_TYPE : defines
  PROPERTY ||--o{ ROOM : contains
  ROOM_TYPE ||--o{ ROOM : classifies
  ROOM ||--o{ BED : contains
  PROPERTY ||--o{ RATE_PLAN : offers
  RATE_PLAN ||--o{ RATE : prices
  PROPERTY ||--o{ BOOKING : receives
  BOOKING ||--o{ BOOKING_UNIT : reserves
  ROOM ||--o{ BOOKING_UNIT : assigned
  BED ||--o{ BOOKING_UNIT : assigned
  BOOKING ||--o{ BOOKING_GUEST : includes
  GUEST ||--o{ BOOKING_GUEST : joins
  PROPERTY ||--o{ INVENTORY_BLOCK : blocks
  PROPERTY ||--o{ OPERATION_TASK : schedules
```

## Núcleo organizacional

| Entidad propuesta | Campos principales | Observaciones |
| --- | --- | --- |
| `organizations` | `id`, `name`, `slug`, `status`, timestamps | Tenant principal |
| `properties` | `id`, `organization_id`, `registry_number`, `name`, `slug`, `timezone`, `currency`, `status` | Sede operativa; número público permanente |
| `profiles` | `id`, nombre, contacto, locale | Extiende `auth.users` sin duplicar credenciales |
| `memberships` | `id`, `organization_id`, `profile_id`, `role`, `status` | Acceso a organización |
| `property_assignments` | `membership_id`, `property_id` | Limita acceso a sedes cuando aplique |

**Pendiente de confirmar con la cliente:** múltiples organizaciones por usuario, jerarquía de grupos y alcance real de cada rol.

## Habitaciones e inventario físico

| Entidad propuesta | Campos principales | Observaciones |
| --- | --- | --- |
| `room_types` | `id`, `property_id`, `name`, `occupancy_mode`, `capacity`, `status` | Categoría comercial |
| `rooms` | `id`, `property_id`, `room_type_id`, `code`, `floor`, `status` | Habitación física |
| `beds` | `id`, `room_id`, `code`, `status` | Solo si se vende por cama |
| `amenities` | `id`, `organization_id`, `name`, `icon_key` | Catálogo reusable |
| `room_type_amenities` | `room_type_id`, `amenity_id` | Asociación comercial |
| `inventory_blocks` | `id`, `property_id`, unidad, rango, motivo, estado | Mantenimiento o uso interno |

`occupancy_mode` es una propuesta con valores como `room`, `bed` o `mixed`.

**Pendiente de confirmar con la cliente:** venta por cama, asignación mixta, numeración, plantas y estados físicos.

## Precios y disponibilidad

| Entidad propuesta | Campos principales | Observaciones |
| --- | --- | --- |
| `rate_plans` | `id`, `property_id`, `name`, condiciones, estado | Flexible, no reembolsable u otros |
| `rates` | `id`, `rate_plan_id`, `room_type_id`, rango, importe, moneda | Precio con vigencia |
| `availability_adjustments` | `id`, `property_id`, `room_type_id`, fecha, cantidad, motivo | Ajustes controlados |
| `restrictions` | `id`, plan/tipo, rango, mínimo, máximo, cerrado | Reglas de venta |

La disponibilidad no debe almacenarse como un único booleano en la habitación. Se calculará usando unidades vendibles, reservas activas, asignaciones y bloqueos para un rango de fechas.

**Pendiente de confirmar con la cliente:** estrategia de inventario, temporadas, ocupación adicional, impuestos, promociones y moneda.

## Solicitudes y reservas

| Entidad propuesta | Campos principales | Observaciones |
| --- | --- | --- |
| `inquiries` | `id`, `property_id`, fechas, huéspedes, contacto, estado, origen | Consulta previa opcional |
| `bookings` | `id`, `property_id`, referencia, fechas, estado, moneda, totales, origen | Registro contractual |
| `booking_units` | `id`, `booking_id`, `room_type_id`, `room_id`, `bed_id`, fechas, precio | Unidad reservada/asignada |
| `booking_status_history` | `id`, `booking_id`, estado anterior/nuevo, actor, timestamp | Auditoría del ciclo |
| `booking_notes` | `id`, `booking_id`, autor, categoría, contenido | Notas internas controladas |

Los importes finales deberían persistirse como snapshot de la cotización y no recalcularse desde tarifas editables.

**Pendiente de confirmar con la cliente:** diferencia entre solicitud y reserva, retenciones, confirmación, referencias y estados definitivos.

## Huéspedes

| Entidad propuesta | Campos principales | Observaciones |
| --- | --- | --- |
| `guests` | `id`, datos mínimos de identidad/contacto, preferencias | Datos personales protegidos |
| `booking_guests` | `booking_id`, `guest_id`, rol, unidad | Asociación histórica |
| `guest_consents` | `id`, `guest_id`, tipo, versión, timestamp | Evidencia de consentimiento |

Los documentos de identidad, si fueran obligatorios, requieren cifrado, retención definida y acceso restringido.

**Pendiente de confirmar con la cliente:** campos legales, menores, acompañantes, nacionalidad, retención y marketing.

## Operación

| Entidad propuesta | Campos principales | Observaciones |
| --- | --- | --- |
| `operation_tasks` | `id`, `property_id`, tipo, unidad, responsable, prioridad, estado, vencimiento | Limpieza y mantenimiento |
| `room_status_history` | `id`, `room_id`, estado, actor, timestamp, nota | Trazabilidad física |
| `incidents` | `id`, `property_id`, unidad/reserva, severidad, estado, nota | Incidencias operativas |
| `audit_events` | actor, organización, sede, acción, entidad, metadatos, timestamp | Cambios sensibles |

**Pendiente de confirmar con la cliente:** operación de limpieza, turnos, responsables, incidencias y tiempos objetivo.

## Contenido

| Entidad propuesta | Campos principales | Observaciones |
| --- | --- | --- |
| `property_content` | `property_id`, locale, campos editoriales, estado, versión | Contenido público por sede |
| `media_assets` | `id`, `organization_id`, storage path, alt, crédito, metadatos | No guardar binarios en tablas |
| `content_publications` | contenido, versión, autor, fecha | Historial de publicación |

**Pendiente de confirmar con la cliente:** CMS, flujo editorial, idiomas y proveedor de almacenamiento.

## Restricciones mínimas propuestas

- Fechas de salida posteriores a entrada.
- Importes no negativos y moneda explícita.
- `slug` único dentro de su ámbito.
- `registry_number` único dentro de la organización, con tres dígitos públicos y prohibición de reutilización.
- Códigos de habitación únicos por propiedad.
- Una membresía activa única por organización y perfil.
- Toda relación hija debe coincidir en `organization_id` o `property_id` con su padre.
- Exclusión o validación transaccional para prevenir solapamientos incompatibles.

## Pendientes antes de migraciones

- **Pendiente de confirmar con la cliente:** reglas de negocio enumeradas en `BUSINESS_RULES.md`.
- **Pendiente de confirmar con la cliente:** jurisdicción, privacidad, fiscalidad y retención.
- **Pendiente de confirmar con la cliente:** proveedor de pagos y alcance contable.
- **Pendiente de confirmar con la cliente:** volumen esperado, canales y estrategia de sincronización.
- **Pendiente de confirmar con la cliente:** necesidad de importación desde sistemas existentes.
