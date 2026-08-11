# Changelog

Todos los cambios relevantes del proyecto se documentarán aquí. El formato sigue de manera ligera [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y el proyecto aún no publica una versión estable.

## [Unreleased]

### Added

- Pen (`design/casa-raiz-product.pen`) como foundation visual y de producto oficial de Casa Raíz.
- Concepto **El registro** con numeración permanente `001`–`004`, estados de propiedad y una única casa activa conceptual (`001`).
- Tokens semánticos `--cr-*`, Fraunces, Inter y primitivas para botones, formularios, estados, tipografía, divisores y estados vacíos.
- Tipos de dominio y mocks Casa Raíz separados para propiedades, habitaciones, camas, tarifas, disponibilidad, solicitudes, reservas, huéspedes, equipo, contenido, media y navegación administrativa.
- Home Pen completa en `/` y estados diferidos explícitos en `/casas/[slug]` y `/solicitar-estancia`.
- Shell administrativo Pen con sidebar, selector de propiedad, topbar y los cuatro grupos de navegación aprobados, sin métricas operativas inventadas.
- Imágenes DEMO locales centralizadas en `public/images/casa-raiz/` y cobertura Vitest de invariantes de la foundation.
- Pruebas Playwright de home, navegación, registro, CTA, menú móvil, accesibilidad básica, assets locales y composición responsive en nueve viewports hasta 1920 × 1080.

- Dirección aprobada “Umbral - Página principal” implementada exclusivamente en `/`, sin mezclar la gramática visual de Stitch.
- Sistema Umbral aislado con Newsreader, Instrument Sans, negro cálido, crema, terracota, hairlines, radios de 2 px y fotografía provisional centralizada.
- Header responsive, hero a sangre, consulta desktop expansible, introducción, sede activa, habitaciones interactivas, experiencia, crecimiento de colección, CTA final y footer propios de la home.
- Índice modal desktop/móvil y consulta móvil como estados internos con trapping, Escape, restauración de foco, fondo `inert` y bloqueo de scroll.
- Secuencia de entrada del hero, progreso, transición de header, parallax, máscaras fotográficas, revelaciones escalonadas, expansión de habitaciones y pulso de WhatsApp.
- Variante completa para `prefers-reduced-motion` que conserva estados finales visibles.
- Capturas Playwright Umbral en 390 × 844, 768 × 1024, 1366 × 768 y 1440 × 900, más índice, consulta, habitación activa y final móvil.
- Cobertura E2E de anclas, menú, consulta, pasos de fechas, habitación, teclado, WhatsApp, trapping, Escape, scroll lock, CTA fijo, footer y movimiento reducido.
- Planos locales de fotografía provisional en `public/images/umbral`, centralizados en `src/mocks/umbral-media.ts` con dimensiones y `blurDataURL` propios.

### Changed

- `/` deja de depender visual y técnicamente de Umbral; las rutas públicas anteriores conservan un layout legado aislado hasta su migración.
- `/admin` deja de mostrar métricas, llegadas, solicitudes y ocupación ficticias; Fase 1 valida solo el shell.
- Los medios heredados que continúan en rutas anteriores usan assets Casa Raíz locales y ya no dependen de `googleusercontent.com`.


- `PublicChrome` conserva el chrome heredado en rutas internas, pero permite que `/` componga el sistema Umbral sin afectar `/sedes`, `/reservar`, `/contacto` o `/admin`.
- Stitch v4 pasa a ser antecedente histórico para la home; continúa temporalmente en páginas internas fuera del alcance actual.
- La consulta de la home deja de abrir el flujo compartido de `/reservar` y adopta los estados inline y bottom sheet aprobados en Umbral, sin crear nuevas rutas ni disponibilidad real.
- La home ya no depende de imágenes remotas (`lh3.googleusercontent.com`, Unsplash) que respondían 403: todas las fotografías se sirven desde `public/images/umbral` con `next/image`.
- Abrir la consulta en escritorio desde el índice o el CTA final lleva la vista hasta el dock del hero; el reset tipográfico de Umbral usa `:where()` para que cada componente conserve su escala.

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

- Las fotografías locales actuales proceden de material DEMO y deben sustituirse por activos licenciados y aprobados antes del lanzamiento.
- Nombre, contenido, ubicación, moneda, tarifas y operación son provisionales.
- Las fotografías de Stitch v4 son referencias demostrativas sin procedencia o licencia documentada en el export y deben sustituirse antes del lanzamiento.
- `npm audit` reporta tres vulnerabilidades altas en `postcss` y `sharp` transitivos de Next.js 16.2.12; la corrección automática propone una degradación incompatible y queda pendiente de una actualización segura de Next.js.
- **Pendiente de confirmar con la cliente:** todas las reglas señaladas en la documentación de producto y negocio.
