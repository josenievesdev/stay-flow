# Changelog

Formato inspirado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/). El proyecto todavía no publica una versión estable.

## [Unreleased]

### Added

- PEN.DEV y `design/casa-raiz-product.pen` como única foundation visual y de producto.
- Concepto **El Registro** con numeración permanente y estados compartidos.
- Tokens `--cr-*`, Fraunces, Inter y un único CSS Casa Raíz.
- UI base: botones, icon buttons, inputs, selects, estados, números, divisores e iconos.
- Componentes públicos Pen para header, menú móvil, hero, manifiesto, registro, preview, habitaciones, CTA y footer.
- Foundation de `/casas/[slug]` y `/solicitar-estancia` como vistas separadas.
- Foundation admin con sidebar de 264 px, property switcher, topbar de 74 px y navegación aprobada.
- Tipos de dominio y datos DEMO centralizados bajo Casa Raíz.
- Fotografías Pen descargadas a `public/images/casa-raiz/` y servidas con `next/image`.
- Pruebas Vitest y Playwright para registro, navegación, responsive, accesibilidad básica y media local.
- Vitest reducido a contratos puros en entorno Node; retiradas dependencias de Testing Library/jsdom sin consumidores.

### Changed

- `/` reconstruida con la composición de Público · 01 La Colección.
- Móvil recompuesto según Pen con hero, registro compacto y CTA inferior.
- `/admin` muestra una foundation honesta y no métricas operativas inventadas.
- `next.config.ts` deja de permitir proveedores remotos de imágenes.
- Documentación de producto, diseño, arquitectura, seguridad y roadmap alineada con Pen.

### Removed

- Todo runtime Umbral, Stitch y Claude Design.
- CSS, tokens, componentes, mocks, tipos, utilidades, imágenes y pruebas visuales heredadas.
- Rutas `/sedes`, `/sedes/[slug]`, `/reservar` y `/contacto` y sus layouts.
- Exports y capturas anteriores de `docs/design-references/`.
- Assets scaffold sin uso y código muerto.
- Flujo provisional de WhatsApp y cualquier canal ficticio.

### Security

- No hay secretos, autenticación, persistencia ni datos personales almacenados.
- El formulario de solicitud permanece deshabilitado hasta disponer de validación de servidor, privacidad y antiabuso.
- `/admin` no debe recibir datos reales antes de autenticación, autorización y RLS.

### Known issues

- Marca, ubicación, inventario, precios, operación y fotografías siguen sin confirmación.
- Las imágenes DEMO deben sustituirse por activos licenciados antes del lanzamiento.
- Las rutas profundas de administración y las vistas Pen A1–A5 todavía no están implementadas.
- `npm audit` reporta vulnerabilidades altas transitivas; no se aplicó una corrección forzada o incompatible.

## Historia

Las direcciones visuales anteriores y sus implementaciones permanecen recuperables en el historial Git y en los tags de seguridad; no forman parte del árbol actual.
