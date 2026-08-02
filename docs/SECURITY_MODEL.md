# Security Model

**Estado:** Modelo preliminar, sin autenticación implementada  
**Última actualización:** 2026-08-02

## Situación actual

Las rutas `/`, `/sedes`, `/sedes/[slug]`, `/reservar`, `/contacto` y `/admin` son públicas. No existen secretos de aplicación, cuentas, sesiones, formularios persistentes, base de datos ni información personal almacenada por la plataforma.

El formulario público procesa los datos únicamente en el navegador y, tras consentimiento, puede entregarlos a WhatsApp mediante un mensaje precargado. El número actual es demostrativo, se bloquea cuando `NODE_ENV` es `production` y no debe habilitarse hasta confirmar número, responsable y política de privacidad. El envío permanece deshabilitado hasta completar la hidratación y su degradación usa POST para no exponer datos personales en la URL.

`/admin` no debe desplegarse con datos operativos reales hasta implementar autenticación, autorización y Row Level Security.

## Objetivos

1. Aislar datos entre organizaciones y propiedades.
2. Aplicar mínimo privilegio por rol y sede.
3. Proteger información personal, reservas, precios y operación.
4. Conservar trazabilidad para cambios sensibles.
5. Evitar que el navegador reciba credenciales privilegiadas.

## Límites de confianza futuros

| Límite | Regla propuesta |
| --- | --- |
| Navegador | Entorno no confiable; nunca contiene service role keys |
| Next.js Server | Valida sesión, intención, entrada y contexto de sede |
| Supabase Auth | Fuente de identidad, no de autorización completa |
| PostgreSQL/RLS | Última barrera obligatoria para acceso a filas |
| Storage | Políticas por organización, sede y tipo de activo |
| Integraciones | Credenciales en servidor y permisos mínimos |

## Roles provisionales

| Rol | Alcance propuesto | Capacidades iniciales |
| --- | --- | --- |
| `organization_owner` | Organización | Configuración, sedes, usuarios, reportes |
| `property_manager` | Sedes asignadas | Inventario, tarifas, reservas, operación |
| `front_desk` | Sedes asignadas | Huéspedes, check-in/out, notas operativas |
| `content_editor` | Organización o sedes | Contenido y medios públicos |

Estos nombres existen solo como tipos preparatorios en `src/lib/permissions/roles.ts`.

**Pendiente de confirmar con la cliente:** roles reales, aprobaciones, segregación de funciones y acceso consolidado.

## Autenticación futura

- Supabase Auth es la opción prevista, no instalada.
- Se priorizarán sesiones seguras mediante cookies gestionadas en servidor.
- El alta administrativa deberá ser por invitación.
- Recuperación, cambio de correo y cierre de sesión deberán invalidar sesiones según riesgo.
- MFA se evaluará para cuentas con acceso financiero o de administración.

**Pendiente de confirmar con la cliente:** métodos de acceso, dominios permitidos, MFA y política de sesión.

## Autorización y RLS

Toda política deberá partir de una membresía activa. Una consulta a datos de sede deberá demostrar:

1. La sesión corresponde a un perfil activo.
2. El perfil tiene membresía activa en la organización de la fila.
3. El rol permite la acción solicitada.
4. La asignación incluye la propiedad cuando el rol no tiene alcance organizacional.

No se aceptará filtrar solo en la interfaz. RLS debe cubrir lectura, inserción, actualización y eliminación, además de Storage.

## Matriz preliminar

| Recurso | Owner | Manager | Front desk | Content editor |
| --- | --- | --- | --- | --- |
| Organización | Administrar | Leer | Sin acceso | Leer mínimo |
| Propiedades | Administrar | Editar asignadas | Leer asignadas | Leer asignadas |
| Inventario y tarifas | Administrar | Administrar asignadas | Leer | Sin acceso |
| Reservas y huéspedes | Administrar | Administrar asignadas | Operar asignadas | Sin acceso |
| Operaciones | Leer/administrar | Administrar asignadas | Operar asignadas | Sin acceso |
| Contenido | Administrar | Administrar asignadas | Leer | Editar asignadas |
| Usuarios y permisos | Administrar | Pendiente | Sin acceso | Sin acceso |

**Pendiente de confirmar con la cliente:** todos los permisos de esta matriz.

## Protección de datos

Clasificación preliminar:

| Nivel | Ejemplos | Medida mínima |
| --- | --- | --- |
| Público | Contenido publicado, amenidades | Integridad y control editorial |
| Interno | Estado de habitaciones, tareas | Autorización por sede |
| Confidencial | Reservas, contacto, notas | RLS, auditoría, minimización |
| Restringido | Identificación, pagos, secretos | Cifrado, acceso limitado, retención estricta |

- No registrar documentos, tokens, datos de pago o información sensible en logs.
- No almacenar datos completos de tarjetas; delegar en un proveedor compatible.
- Definir borrado, anonimización y retención por categoría.

**Pendiente de confirmar con la cliente:** jurisdicción, base legal, avisos de privacidad y plazos de retención.

## Entrada y salida

- Validar datos en el límite del servidor, aunque el cliente use controles nativos.
- Escapar contenido editorial y restringir HTML enriquecido.
- Validar tipo, tamaño, metadatos y permisos de archivos.
- Proteger formularios públicos con rate limiting y mecanismos antiabuso proporcionales.
- Mantener el handoff a terceros explícito, con consentimiento y sin registrar el mensaje en URLs propias, analítica o logs.
- Evitar identificadores secuenciales que revelen volumen.

## Secretos y configuración

- Los archivos `.env*` permanecen ignorados por Git.
- Solo claves explícitamente públicas usarán prefijo `NEXT_PUBLIC_`.
- Service role keys solo vivirán en entornos de servidor controlados.
- Se documentará rotación y responsables antes del primer secreto productivo.

## Auditoría y monitoreo

Eventos candidatos: inicio de sesión, cambio de rol, exportación, cambio de tarifa, cambio de estado de reserva, acceso a documento y uso de privilegios elevados.

**Pendiente de confirmar con la cliente:** retención de auditoría, alertas, responsables y procedimiento de incidentes.

## Amenazas prioritarias

- Acceso cruzado entre sedes u organizaciones.
- Escalada de privilegios por metadatos manipulados.
- Exposición accidental del panel administrativo.
- Enumeración o scraping de reservas y huéspedes.
- XSS en contenido editable.
- Abuso de formularios públicos y WhatsApp.
- Doble reserva por condiciones de carrera.
- Filtración de secretos en código cliente o logs.

## Puerta de salida para datos reales

Antes de usar datos reales deben existir autenticación, políticas RLS probadas, autorización por sede, validación del servidor, manejo de errores seguro, auditoría básica, backups y revisión de privacidad.
