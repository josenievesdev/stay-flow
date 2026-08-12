# Product Brief

**Estado:** Foundation Pen
**Última actualización:** 2026-08-11

## Resumen

Casa Raíz es una colección numerada de propiedades con historia. El producto combina descubrimiento público y una futura consola operativa sin convertir las casas en artículos intercambiables de marketplace.

Nombre, ubicación, fotografía, tarifas, inventario y datos operativos actuales siguen siendo DEMO o provisionales.

## Problema

La organización necesita una identidad propia para presentar una primera casa y una base capaz de crecer hacia múltiples propiedades sin perder contexto local, trazabilidad ni control operativo.

## Mecanismo

El Registro asigna un número permanente y no reutilizable a cada propiedad. Ese número acompaña la casa desde Detectada hasta Abierta y conecta web, consola y futura base de datos.

## Personas

| Perfil | Necesidad | Estado |
| --- | --- | --- |
| Persona viajera | Entender la colección, descubrir una casa y solicitar estancia | Hipótesis actual |
| Recepción | Gestionar solicitudes, llegadas, salidas y huéspedes | Hipótesis futura |
| Gerencia | Controlar inventario, tarifas y operación por propiedad | Hipótesis futura |
| Dirección | Administrar registro, propiedades y equipo | Hipótesis futura |
| Contenido | Mantener ficha y fotografía pública | Hipótesis futura |

## Alcance actual

### Incluido

- Next.js, React, TypeScript estricto y App Router;
- design system Pen y tokens semánticos;
- Público · 01 en `/`;
- foundations de propiedad y solicitud en rutas separadas;
- shell administrativo Pen;
- tipos y mocks DEMO;
- Vitest, Playwright y documentación viva.

### Excluido

- base de datos, Supabase y migraciones;
- autenticación, autorización y RLS;
- formularios productivos y canales externos;
- disponibilidad y reservas reales;
- pagos, facturación y devoluciones;
- Airbnb, OTAs y channel managers;
- métricas u operación real en la consola.

## Criterios de éxito de la foundation

- Pen es la única fuente visual y de producto;
- `/` mantiene composición y densidad en desktop y móvil;
- las rutas oficiales cargan sin errores;
- no existe runtime heredado ni proveedor temporal de imágenes;
- no hay overflow desde 320 px hasta 1920 px;
- datos DEMO viven fuera de JSX;
- typecheck, lint, unit tests, build y E2E pasan.

## Pendientes de validación

- marca, idioma y tono final;
- país, ciudad, barrio y dirección de `001`;
- inventario, tipologías, camas y capacidades;
- moneda, impuestos, tarifas y servicios;
- perfiles reales de huéspedes y equipo;
- fotografías, logotipo, licencias y créditos;
- privacidad, canales, SLA y confirmación;
- indicadores de éxito comercial y operativo.
