# User Flows

**Estado:** Flujos iniciales  
**Última actualización:** 2026-08-02

## Convenciones

- **Actual:** existe como interfaz navegable en esta fase.
- **Preparado:** existe la estructura visual, pero no guarda ni consulta datos.
- **Futuro:** requiere descubrimiento e implementación posterior.

## Descubrir la colección y una sede

**Estado:** Actual

1. La persona entra a `/`.
2. Comprende la propuesta de empresa, el manifiesto y la filosofía de hospitalidad.
3. Abre `/sedes` para revisar la sede activa y el espacio de próxima apertura.
4. Entra a `/sedes/casa-raiz-centro` para recorrer casa, habitaciones, amenidades, experiencia, galería y ubicación.
5. Puede iniciar una consulta general o contextual desde el primer pantallazo y desde la sede.
6. Llega a `/reservar` o `/contacto` sin interpretar la acción como reserva confirmada.

**Pendiente de confirmar con la cliente:** orden final de contenidos, llamados a la acción y argumentos de reserva directa.

## Consultar disponibilidad

**Estado:** Preparado

1. La persona elige entrada, salida y número de huéspedes.
2. El panel nativo valida fechas, orden cronológico y mínimo de una persona huésped.
3. Pulsa “Continuar consulta” y llega a `/reservar` con sede, fechas y huéspedes precargados en la URL.
4. En esta fase no se consulta inventario ni se promete disponibilidad.
5. En una fase futura, el servidor validará sede, capacidad, zona horaria e inventario antes de mostrar opciones.

**Pendiente de confirmar con la cliente:** si el resultado permitirá reserva inmediata, solicitud manual o ambos caminos.

## Solicitar una estancia

**Estado:** Preparado

1. La persona abre `/reservar` de forma general o con datos precargados.
2. Selecciona sede y preferencia de habitación, completa fechas, huéspedes y contacto.
3. Acepta el aviso provisional de uso de datos.
4. La interfaz valida los campos y enfoca el primer error.
5. Construye un mensaje estructurado que aclara que la consulta no confirma una reserva.
6. En desarrollo abre WhatsApp sin guardar datos; en producción el número demostrativo queda bloqueado.

**Pendiente de confirmar con la cliente:** datos obligatorios, consentimiento, pago, confirmación y tiempo de respuesta.

## Contactar por WhatsApp

**Estado:** Preparado

1. La persona completa un formulario de consulta en `/reservar`, `/contacto` o la página de una sede.
2. El sistema valida la información y prepara un mensaje contextual para `wa.me`.
3. El número actual es demostrativo y solo se permite fuera de producción.
4. La interfaz conserva un enlace directo de respaldo si el navegador bloquea la nueva ventana.

**Pendiente de confirmar con la cliente:** número, horarios, responsable, mensaje precargado y consentimiento para el canal.

## Revisar la operación diaria

**Estado:** Actual con datos simulados

1. El equipo entra a `/admin` sin autenticación durante esta fase.
2. Revisa sede activa, fecha e indicadores.
3. Comprueba ocupación, llegadas, salidas y solicitudes.
4. Consulta estado de habitaciones.
5. Observa el pulso semanal y la actividad reciente.

**Pendiente de confirmar con la cliente:** orden de prioridad, indicadores oficiales y acciones rápidas necesarias por rol.

## Cambiar de sede

**Estado:** Preparado

1. La persona abre el selector de sede.
2. Elige una propiedad autorizada.
3. La interfaz futura conservará el contexto en navegación y consultas.
4. Los datos se limitarán a la sede elegida, salvo vistas organizacionales autorizadas.

Actualmente solo existe una opción simulada.

**Pendiente de confirmar con la cliente:** sede predeterminada, persistencia de selección y vistas consolidadas entre sedes.

## Gestionar una solicitud

**Estado:** Futuro

1. Recepción abre una solicitud pendiente.
2. Revisa fechas, huéspedes, preferencia e historial de contacto.
3. Comprueba inventario y tarifa.
4. Cotiza, confirma, rechaza o pide información.
5. El sistema registra actor, cambio y comunicación.

**Pendiente de confirmar con la cliente:** estados, SLA de respuesta, plantillas y permisos de aprobación.

## Check-in

**Estado:** Futuro

1. Recepción abre la llegada.
2. Verifica identidad y datos requeridos.
3. Confirma o ajusta la unidad asignada.
4. Registra pago o garantía si aplica.
5. Entrega información de la casa.
6. Marca la estancia como activa.

**Pendiente de confirmar con la cliente:** requisitos legales, depósito, firma, asignación de cama y proceso para llegadas tardías.

## Check-out

**Estado:** Futuro

1. Recepción revisa saldos e incidencias.
2. Registra salida.
3. La unidad cambia al estado operativo correspondiente.
4. Se genera una tarea de limpieza si aplica.
5. Se solicita retroalimentación según consentimiento.

**Pendiente de confirmar con la cliente:** cierre financiero, inspección, daños, llaves y automatizaciones posteriores.

## Gestionar contenido

**Estado:** Futuro

1. Una persona autorizada elige una sede.
2. Edita contenido o reemplaza una imagen.
3. Previsualiza la experiencia pública.
4. Envía a aprobación o publica.
5. El sistema conserva versión y actor.

**Pendiente de confirmar con la cliente:** roles editoriales, flujo de aprobación, idiomas y proveedor de almacenamiento.
