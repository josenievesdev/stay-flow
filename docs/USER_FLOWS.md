# User Flows

**Estado:** Foundation Pen
**Última actualización:** 2026-08-11

## Convenciones

- **Actual:** interfaz navegable implementada.
- **Preparado:** estructura Pen disponible, sin datos ni comportamiento productivo.
- **Futuro:** requiere reglas e infraestructura.

## Descubrir la colección

**Estado:** Actual

1. La persona entra a `/`.
2. Comprende el concepto desde el hero y el manifiesto.
3. Recorre El Registro y sus números permanentes.
4. Distingue `001` como abierta y `002`–`004` como DEMO.
5. Revisa el preview, galería y habitaciones demostrativas de `001`.
6. Puede abrir la ficha separada o iniciar una solicitud.

En móvil, el primer viewport prioriza hero, registro y CTA inferior; no comprime la composición desktop.

## Ver una propiedad

**Estado:** Preparado

1. La persona abre `/casas/casa-raiz-001` desde El Registro.
2. Revisa mosaico, identidad, estado y habitaciones.
3. Ve el aviso explícito de que ubicación, inventario, precio y fotografía son DEMO.
4. Puede avanzar a `/solicitar-estancia`.

La ficha completa de Público · 02 sigue pendiente.

## Solicitar una estancia

**Estado:** Preparado

1. La persona abre `/solicitar-estancia`.
2. Comprende que una solicitud futura no confirmará disponibilidad ni reserva.
3. Ve los campos previstos y el resumen de condiciones.
4. El fieldset y el envío permanecen deshabilitados.

Antes de habilitar el flujo deben aprobarse campos, consentimiento, privacidad, validación de servidor, antiabuso, persistencia y canal de respuesta.

## Revisar la consola

**Estado:** Preparado

1. El equipo abre `/admin` sin datos reales.
2. Reconoce `001` en el property switcher.
3. Recorre los grupos Operación, Alojamiento, Contenido y Administración.
4. Solo `Hoy` está habilitado.
5. El estado central explica que la operación llega en Fase 2.

`/admin` no puede usar datos reales antes de autenticación, autorización y RLS.

## Cambiar de propiedad

**Estado:** Futuro

1. Una persona autenticada abre el property switcher.
2. Elige una propiedad permitida.
3. Navegación, consultas y acciones conservan ese contexto.
4. El servidor y RLS limitan los datos a la asignación autorizada.

## Gestionar solicitudes, reservas y estancia

**Estado:** Futuro

- revisar y responder solicitudes;
- comprobar inventario y tarifa;
- cotizar o confirmar según reglas;
- registrar actor y cambios;
- asignar habitación o cama;
- gestionar check-in, check-out, limpieza e incidencias.

Estados, SLA, documentos, pagos, cancelación, no-show y permisos siguen pendientes de aprobación.
