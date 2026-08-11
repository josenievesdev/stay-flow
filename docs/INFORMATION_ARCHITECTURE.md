# Information Architecture

**Estado:** Foundation Pen · Fase 1

**Última actualización:** 2026-08-11

## Principios

1. **El registro** es la identidad estable compartida entre colección pública y consola.
2. App Router compone rutas y metadatos; los componentes permanecen fuera de `app`.
3. Tipos, mocks, presentación y utilidades se mantienen separados.
4. Los datos no confirmados se clasifican como `demo` o `provisional` antes de llegar a JSX.
5. Las features aparecen cuando exista lógica real; no se crean carpetas vacías para anticiparla.
6. Server Components son el valor por defecto y las islas cliente se reservan para interacción real.

## Mapa público

| Ruta o ancla | Propósito | Estado |
| --- | --- | --- |
| `/` | “La Colección”, concepto, registro, Casa 001, habitaciones y CTA | Pen · implementado |
| `/#registro` | Entradas permanentes `001`–`004` | Pen · implementado |
| `/#casa-001` | Casa fundadora activa conceptual | Pen · implementado |
| `/#habitaciones` | Formatos de estancia DEMO | Pen · implementado |
| `/casas/[slug]` | Ficha de una casa registrada | Pen · estado diferido |
| `/solicitar-estancia` | Solicitud directa | Pen · estado diferido |
| `/contacto` | Canal general y captación provisional | Legado · operativo |
| `/sedes`, `/sedes/[slug]` | Índice y detalle anteriores | Legado · pendiente de migración |
| `/reservar` | Consulta anterior por WhatsApp | Legado · pendiente de migración |

La pantalla “Público · 04 Móvil” es una referencia responsive y no una ruta.

## Mapa administrativo

`/admin` implementa el shell Pen y un estado vacío honesto. Las rutas de navegación profundas no se crean hasta Fase 2.

| Grupo | Destinos previstos | Estado |
| --- | --- | --- |
| Operación | Hoy, Disponibilidad, Reservas, Solicitudes, Limpieza, Mantenimiento | Shell; solo Hoy habilitado |
| Alojamiento | Habitaciones y camas, Tarifas y temporadas | Shell diferido |
| Contenido | Fotografías, Ficha de la casa | Shell diferido |
| Administración | Propiedades, Huéspedes, Equipo, Ajustes | Shell diferido |

## Estructura actual

```text
src/
├── app/
│   ├── (public)/
│   │   ├── casas/[slug]/page.tsx
│   │   ├── solicitar-estancia/page.tsx
│   │   ├── page.tsx
│   │   └── rutas públicas legadas
│   ├── (admin)/admin/
│   │   ├── layout.tsx
│   │   └── page.tsx
│   └── layout.tsx
├── components/
│   ├── casa-raiz/
│   │   ├── admin/shared/
│   │   ├── public/
│   │   └── ui/
│   ├── public/
│   ├── booking/
│   └── ui/
├── mocks/
│   ├── casa-raiz/
│   └── datos de rutas legadas
├── styles/
│   ├── casa-raiz.css
│   └── globals.css
└── types/
    └── casa-raiz.ts
```

## Routing y layouts

- `(public)` y `(admin)` no alteran las URLs.
- El layout raíz carga Fraunces, Inter, Manrope y estilos globales.
- La home y las rutas Pen componen `CasaRaizPublicShell` sin cargar el chrome legado.
- `/sedes`, `/reservar` y `/contacto` reciben `LegacyPublicLayout` en layouts anidados mientras esperan migración.
- `/casas/[slug]` prerenderiza únicamente slugs publicables; actualmente solo `casa-raiz-001`.
- `/admin/layout.tsx` monta el shell una vez y deja el contenido operativo como hijo.
- No existe API porque Fase 1 no expone contratos HTTP ni persistencia.

## Contratos de dominio

`src/types/casa-raiz.ts` define `Property`, `PropertyStatus`, `Room`, `RoomType`, `Bed`, `AvailabilityStatus`, `Rate`, `StayRequest`, `Reservation`, `Guest` y `TeamMember`, además de clasificación de datos e inventario diario.

Los mocks Casa Raíz se separan por responsabilidad: propiedades, media, habitaciones, disponibilidad, solicitudes, reservas, huéspedes, equipo, contenido y shell administrativo.

## Flujo de dependencias

```text
app → components/casa-raiz → mocks/casa-raiz
                       ↘ types/casa-raiz
                       ↘ components/ui/icon
styles/globals.css → styles/casa-raiz.css
```

- Las rutas componen superficies y metadatos.
- Los componentes representan datos e intenciones, sin inventar reglas operativas.
- Los mocks son sustituibles por repositorios futuros.
- Supabase, autenticación y permisos no entran en el grafo hasta que existan reglas aprobadas.

## Próxima expansión

Fase 2 puede completar Público 02, Público 03 y las vistas A1–A5 sobre esta misma foundation. La creación de rutas, features o persistencia debe ocurrir junto con su primer contrato real y sus pruebas.
