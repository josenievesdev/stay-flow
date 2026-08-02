# Changelog

Todos los cambios relevantes del proyecto se documentarán aquí. El formato sigue de manera ligera [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y el proyecto aún no publica una versión estable.

## [Unreleased]

### Added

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

### Known issues

- Las imágenes dependen temporalmente de Unsplash.
- Nombre, contenido, ubicación, moneda, tarifas y operación son provisionales.
- `npm audit` reporta tres vulnerabilidades altas en `postcss` y `sharp` transitivos de Next.js 16.2.12; la corrección automática propone una degradación incompatible y queda pendiente de una actualización segura de Next.js.
- **Pendiente de confirmar con la cliente:** todas las reglas señaladas en la documentación de producto y negocio.
