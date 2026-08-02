# Product Brief

**Estado:** Borrador inicial  
**Última actualización:** 2026-08-02

## Resumen

Plataforma digital para una empresa de hostales que comienza con una propiedad y necesita crecer hacia una operación multisede dentro de una misma organización. El producto combina una experiencia pública de descubrimiento y reserva directa con un panel interno para contenido, inventario y operación.

El nombre **Casa Raíz**, la ubicación, las fotografías, las tarifas y todos los datos visibles actuales son demostrativos.

## Problema

La empresa necesita una base propia para presentar su propuesta de hospitalidad, reducir la dependencia de intermediarios y centralizar una operación que aumentará en complejidad al incorporar nuevas sedes.

## Visión

Construir una plataforma que haga sentir cercana la experiencia antes de la llegada y que permita al equipo operar varias propiedades sin perder contexto local ni control sobre la información.

## Objetivos iniciales

1. Crear una identidad digital pública cálida, editorial, contemporánea y claramente diferenciada de una plantilla corporativa.
2. Presentar sedes, habitaciones, amenidades, precios orientativos y disponibilidad.
3. Preparar una navegación operativa para solicitudes, reservas, habitaciones y actividad diaria.
4. Definir límites técnicos compatibles con una futura implementación multiusuario y multi-tenant en Supabase.
5. Establecer documentación viva antes de fijar reglas de negocio desconocidas.

## Personas usuarias

| Perfil | Necesidad principal | Estado del conocimiento |
| --- | --- | --- |
| Persona viajera | Descubrir la propuesta, comparar habitaciones y consultar disponibilidad | Hipótesis inicial |
| Recepción | Ver llegadas, salidas, ocupación y pendientes del día | Hipótesis inicial |
| Gerencia de sede | Gestionar inventario, tarifas, bloqueos y operación local | Hipótesis inicial |
| Dirección de organización | Comparar sedes y controlar configuración global | Hipótesis futura |
| Edición de contenido | Mantener textos, fotografías, servicios y páginas públicas | Hipótesis futura |

## Propuesta de valor

### Para huéspedes

- Información clara y visual antes de llegar.
- Contacto directo con el equipo del hostal.
- Una experiencia que comunica el carácter local de cada sede.

### Para el equipo

- Un punto central para entender el estado diario de cada propiedad.
- Estructura preparada para separar organización, sede, inventario y permisos.
- Menos duplicación entre contenido público y operación interna.

## Alcance de esta fase

### Incluido

- Next.js con App Router, React, TypeScript estricto y Tailwind CSS.
- Sistema visual mediante variables CSS semánticas.
- Experiencia pública responsive en cinco rutas, con contenido simulado y narrativa de colección.
- Panel de consulta, formulario validado y entrega contextual a WhatsApp sin persistencia.
- Dashboard administrativo provisional con contenido simulado.
- Configuración de Vitest y Playwright.
- Límites de carpetas para una futura integración con Supabase.
- Documentación inicial de producto, datos, seguridad y decisiones.

### Excluido

- Base de datos y migraciones.
- Supabase y variables de entorno asociadas.
- Autenticación, autorización y Row Level Security.
- Disponibilidad o reservas reales.
- Pagos, facturación y devoluciones.
- Sincronización con Airbnb, OTAs o channel managers.
- Correo, número de WhatsApp o notificaciones productivas; el número demostrativo queda bloqueado en producción.

## Criterios de éxito de la fase

- Las rutas `/`, `/sedes`, `/sedes/[slug]`, `/reservar`, `/contacto` y `/admin` cargan sin errores.
- La interfaz no presenta desbordamiento horizontal en los viewports acordados.
- La consulta de estancia es visible o accesible en el primer pantallazo.
- Lint, TypeScript, pruebas unitarias y build finalizan correctamente.
- Todo dato comercial o de contacto demostrativo vive fuera de los componentes visuales.
- Las decisiones desconocidas quedan registradas y no codificadas como reglas definitivas.

## Pendientes de validación

- **Pendiente de confirmar con la cliente:** nombre comercial, identidad verbal y arquitectura de marca.
- **Pendiente de confirmar con la cliente:** país, ciudad, barrio, dirección y contexto cultural de la primera sede.
- **Pendiente de confirmar con la cliente:** perfiles reales de huéspedes y mercados prioritarios.
- **Pendiente de confirmar con la cliente:** número de habitaciones, camas, capacidades y tipologías.
- **Pendiente de confirmar con la cliente:** moneda, impuestos, tarifas y servicios incluidos.
- **Pendiente de confirmar con la cliente:** indicadores de éxito comercial y operativo.
- **Pendiente de confirmar con la cliente:** idiomas requeridos y estrategia de internacionalización.
- **Pendiente de confirmar con la cliente:** tono final, fotografías, logotipo y activos de marca.
