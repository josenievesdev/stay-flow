# Information Architecture

**Estado:** Foundation Pen
**Última actualización:** 2026-08-11

## Principios

1. El Registro es la identidad estable de público, consola y futura base de datos.
2. App Router compone rutas y metadatos; los componentes viven fuera de `app`.
3. Server Components son el valor por defecto.
4. Tipos, datos DEMO y presentación permanecen separados.
5. Solo existe el namespace visual `components/casa-raiz`.
6. Las features profundas aparecen con su primera lógica real, no antes.

## Mapa público

| Ruta | Responsabilidad | Estado |
| --- | --- | --- |
| `/` | Público · 01 La Colección | Implementada |
| `/casas/[slug]` | Propiedad registrada | Foundation implementada |
| `/solicitar-estancia` | Solicitud directa | Foundation implementada; envío deshabilitado |

Las anclas de `/` navegan contenido de esa vista (`#concepto`, `#registro`, `#casa-001`, `#habitaciones`, `#diario`). Propiedad y solicitud son páginas separadas. `/sedes`, `/reservar` y `/contacto` ya no forman parte de la arquitectura.

## Mapa administrativo

`/admin` monta `AdminShell` una sola vez.

| Grupo | Destinos previstos | Estado |
| --- | --- | --- |
| Operación | Hoy, Disponibilidad, Reservas, Solicitudes, Limpieza, Mantenimiento | Solo Hoy habilitado |
| Alojamiento | Habitaciones y camas, Tarifas y temporadas | Diferido |
| Contenido | Fotografías, Ficha de la casa | Diferido |
| Administración | Propiedades, Huéspedes, Equipo, Ajustes | Diferido |

## Estructura

```text
src/
├── app/
│   ├── (public)/
│   │   ├── page.tsx
│   │   ├── casas/[slug]/page.tsx
│   │   └── solicitar-estancia/page.tsx
│   ├── (admin)/admin/
│   │   ├── layout.tsx
│   │   └── page.tsx
│   └── layout.tsx
├── components/casa-raiz/
│   ├── ui/
│   ├── public/
│   └── admin/
├── mocks/casa-raiz/
├── styles/
└── types/casa-raiz.ts
```

## Contratos

`src/types/casa-raiz.ts` define `Property`, `PropertyStatus`, `Room`, `RoomType`, `Bed`, `Rate`, `AvailabilityStatus`, `StayRequest`, `Reservation`, `Guest` y `TeamMember`, además de media, iconos y clasificación de datos.

## Dependencias

```text
app → components/casa-raiz → mocks/casa-raiz
                        ↘ types/casa-raiz
styles/globals.css → styles/casa-raiz.css
```

No existe API, SDK de base de datos, autenticación ni capa de repositorios. El límite futuro de Supabase está documentado, no implementado.
