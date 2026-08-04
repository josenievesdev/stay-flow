# Changelog

Todos los cambios relevantes del proyecto se documentarán aquí. El formato sigue de manera ligera [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y el proyecto aún no publica una versión estable.

## [Unreleased]

### Added

- Dirección visual Stitch v4 implementada en `/` con header flotante, hero social, disponibilidad, franja de colección, sede activa, habitaciones, experiencia local, CTA final y footer.
- Composición responsive específica: tarjetas de habitaciones en escritorio, carrusel scroll-snap en móvil y CTA fijo móvil con supresión sobre hero, menú, reserva, cierre y footer.
- Flujo reutilizable de consulta en dos pasos con panel fotográfico de escritorio, bottom sheet móvil y acceso directo mediante `/reservar`.
- Campos de fecha visibles en `dd/mm/aaaa`, normalización interna a ISO y validación accesible por paso.
- Mocks separados para medios de Stitch, habitaciones destacadas, experiencia local y configuración provisional de WhatsApp.
- Capturas Playwright de página completa en cinco viewports y de ambos pasos del formulario en escritorio y móvil.
- Cobertura E2E para menú, apertura y cierre, pasos, validación, volver, WhatsApp, carrusel, CTA fijo, navegación, footer, geometría y límites con `/admin`.

- Proyecto Next.js con App Router, React, TypeScript estricto y Tailwind CSS.
- Variables CSS semánticas para paleta, tipografías, sombras y superficies.
- Fraunces y Manrope cargadas con `next/font`.
- Experiencia pública “La carta de estancias” en `/`, `/sedes`, `/sedes/[slug]`, `/reservar` y `/contacto`.
- Shell público con menú móvil full-screen y panel de consulta mediante diálogos nativos separados.
- Formulario validado con preselección contextual, resumen de errores, foco accesible y mensaje estructurado para WhatsApp.
- Guardia que impide usar el número demostrativo de WhatsApp en producción.
- Dashboard provisional en `/admin` con sidebar, selector de sede, métricas, ocupación, llegadas, salidas, solicitudes, habitaciones, semana y actividad.
- Datos simulados tipados y centralizados para ambas áreas.
- Componentes UI reutilizables: Button, Input, Select, StatusBadge, Icon y SectionHeading.
- Utilidades de moneda, fechas ISO, navegación activa, validación, roles y WhatsApp.
- Configuración de Vitest, Testing Library y Playwright.
- Proyectos Playwright para diez viewports de aceptación, desde 320 × 568 hasta 1440 × 900.
- Capturas visuales opt-in para las cinco rutas públicas en móvil y escritorio.
- Documentación inicial de producto, reglas, flujos, arquitectura, diseño, datos, seguridad, roadmap y decisiones.

### Security

- No se incorporaron datos reales, autenticación, secretos ni clientes de base de datos.
- `.env*`, resultados de pruebas y artefactos de build quedan fuera del control de versiones.
- El handoff de WhatsApp continúa sin persistencia y rechaza explícitamente el número provisional en producción.

### Known issues

- Las imágenes dependen temporalmente de Unsplash y del host de medios usado por Stitch v4.
- Nombre, contenido, ubicación, moneda, tarifas y operación son provisionales.
- Las fotografías de Stitch v4 son referencias demostrativas sin procedencia o licencia documentada en el export y deben sustituirse antes del lanzamiento.
- `npm audit` reporta tres vulnerabilidades altas en `postcss` y `sharp` transitivos de Next.js 16.2.12; la corrección automática propone una degradación incompatible y queda pendiente de una actualización segura de Next.js.
- **Pendiente de confirmar con la cliente:** todas las reglas señaladas en la documentación de producto y negocio.
