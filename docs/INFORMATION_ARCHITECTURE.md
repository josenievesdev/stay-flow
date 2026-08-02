# Information Architecture

**Estado:** Arquitectura inicial  
**Última actualización:** 2026-08-02

## Principios

1. Separar experiencia pública y operación administrativa sin duplicar identidad visual.
2. Mantener el App Router enfocado en rutas y los componentes fuera de `app`.
3. Separar datos simulados, tipos, presentación y lógica pura.
4. Introducir carpetas de feature cuando exista comportamiento de dominio real, no como contenedores vacíos.
5. Tratar organización y sede como contextos distintos desde el diseño inicial.

## Mapa público

| Ruta o ancla | Propósito | Estado |
| --- | --- | --- |
| `/` | Empresa, manifiesto, colección y filosofía | Implementado |
| `/#coleccion` | Entrada directa a la colección | Implementado |
| `/#filosofia` | Principios de hospitalidad | Implementado |
| `/sedes` | Índice de sede activa y próxima apertura | Implementado |
| `/sedes/[slug]` | Detalle de propiedad, habitaciones y contexto local | Implementado |
| `/sedes/[slug]#habitaciones` | Tipologías y precios demostrativos | Implementado |
| `/sedes/[slug]#experiencia` | Propuesta local de la sede | Implementado |
| `/sedes/[slug]#galeria` | Galería editorial | Implementado |
| `/sedes/[slug]#ubicacion` | Contexto de ubicación | Implementado |
| `/reservar` | Formulario de consulta directa | Implementado sin persistencia |
| `/contacto` | Canales, formulario y aviso provisional | Implementado con datos demostrativos |
| `/habitaciones/[slug]` | Detalle futuro de una habitación | Futuro |

## Mapa administrativo

| Ruta o módulo | Propósito | Estado |
| --- | --- | --- |
| `/admin` | Resumen operativo de la sede | Implementado con mocks |
| Calendario | Inventario y movimientos | Vista resumida |
| Solicitudes | Consultas pendientes | Vista resumida |
| Reservas | Ciclo de estancia | Futuro |
| Habitaciones | Inventario y estado operativo | Vista resumida |
| Huéspedes | Perfiles e historial | Futuro |
| Tarifas | Planes y reglas | Futuro |
| Operaciones | Limpieza, bloqueos, incidencias | Futuro |
| Contenido | Sitio público por sede | Futuro |
| Usuarios | Membresías y permisos | Futuro |
| Configuración | Organización y propiedades | Futuro |

## Estructura de código actual

```text
src/
├── app/
│   ├── (public)/
│   │   ├── contacto/page.tsx
│   │   ├── reservar/page.tsx
│   │   ├── sedes/[slug]/page.tsx
│   │   ├── sedes/page.tsx
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── (admin)/admin/page.tsx
│   └── layout.tsx
├── components/
│   ├── public/
│   ├── admin/
│   ├── booking/
│   └── ui/
├── lib/
│   ├── currency/
│   ├── dates/
│   ├── navigation/
│   ├── permissions/
│   ├── react/
│   ├── supabase/
│   ├── validation/
│   └── whatsapp/
├── mocks/
│   ├── booking.ts
│   ├── company.ts
│   ├── contact.ts
│   └── properties.ts
├── styles/
└── types/
```

## Estrategia de routing

- `(public)` y `(admin)` son route groups y no forman parte de la URL.
- El layout raíz carga metadatos, tipografías y estilos comunes.
- El layout público compone header, footer y dos diálogos nativos: menú móvil y consulta.
- Los slugs conocidos se prerenderizan; un slug desconocido ejecuta `notFound()` y muestra el cierre editorial de la sede.
- No se creó `src/app/api` porque esta fase no expone contratos HTTP reales.
- Cuando existan endpoints, cada `route.ts` deberá delegar en una feature y no contener reglas de negocio.

## Features futuras

| Feature | Responsabilidad prevista |
| --- | --- |
| `properties` | Organización, sedes, configuración y contexto activo |
| `rooms` | Tipos, habitaciones, camas y estado físico |
| `availability` | Inventario por fecha y bloqueos |
| `pricing` | Monedas, planes, tarifas, impuestos y promociones |
| `bookings` | Solicitudes, reservas, modificaciones y ciclo de estancia |
| `guests` | Personas, acompañantes, preferencias y consentimiento |
| `operations` | Limpieza, mantenimiento, tareas e incidencias |
| `content` | Contenido público, medios, publicación y traducción |
| `users` | Membresías, roles y permisos |

Estas carpetas no se crean vacías. Cada feature deberá aparecer al incorporar su primer contrato, caso de uso o prueba.

## Flujo de dependencias previsto

```text
app → components → features → lib
                 ↘ types
mocks → components/types
```

- `app` compone rutas y metadatos.
- `components` presenta información y emite intenciones; el shell de diálogos y los formularios son islas cliente.
- `features` concentrará casos de uso y reglas de dominio.
- `lib/validation` y `lib/whatsapp` contienen la lógica pura de la consulta provisional.
- `lib/supabase` será el único límite para clientes de Supabase cuando exista integración.
- Los componentes no llamarán directamente a Supabase.

## Navegación y contexto multisede

La sede activa aparece explícitamente en el panel. En una fase futura, el contexto deberá derivarse de una ruta, preferencia o estado del servidor validado contra la membresía de la persona usuaria.

**Pendiente de confirmar con la cliente:** estrategia de URL por sede, vistas consolidadas y sede predeterminada.

## Pendientes de validación

- **Pendiente de confirmar con la cliente:** páginas públicas adicionales y necesidad de blog o guía local.
- **Pendiente de confirmar con la cliente:** módulos administrativos prioritarios después del dashboard.
- **Pendiente de confirmar con la cliente:** idiomas y rutas localizadas.
- **Pendiente de confirmar con la cliente:** profundidad de navegación en móvil para el panel.
- **Pendiente de confirmar con la cliente:** si habrá portales separados para huéspedes o aliados.
