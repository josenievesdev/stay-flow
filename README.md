# Stay Flow

**Plataforma web en desarrollo para presentar y gestionar Casa Raíz como una colección numerada de propiedades.**

Stay Flow es un proyecto real desarrollado para un negocio de alojamientos que busca crecer desde una primera propiedad hacia una colección de sedes.

La plataforma está pensada para mostrar primero la identidad de la empresa y luego cada propiedad, evitando que la experiencia se sienta como un marketplace genérico.

> **Estado actual:** la Fase 1 de la foundation Pen está implementada. `/` presenta **El registro** y `/admin` contiene solo el shell base. Los datos y fotografías actuales son DEMO o provisionales; no existen reservas reales, autenticación, pagos ni persistencia.

---

## Origen del proyecto

Stay Flow nació a partir de una necesidad real de una emprendedora que compra propiedades y las transforma en hostales.

La idea inicial fue crear una plataforma propia que le permitiera presentar su negocio, mostrar sus sedes y preparar una base para una futura operación multisede.

El proyecto se encuentra todavía en una fase de definición visual, de producto y arquitectura, por lo que varios nombres, imágenes, tarifas, ubicaciones y datos utilizados actualmente son provisionales.

---

## Objetivo

La plataforma busca permitir que una persona pueda:

1. conocer la empresa y su propuesta;
2. explorar las diferentes sedes;
3. consultar información de una propiedad;
4. iniciar una consulta de estancia;
5. continuar la conversación por WhatsApp.

A futuro, la misma base podrá evolucionar hacia:

- disponibilidad real;
- solicitudes persistentes;
- inventario de habitaciones;
- reservas;
- operación administrativa multisede.

Estas funciones futuras todavía no forman parte de la implementación actual.

---

## Principios del producto

Stay Flow parte de varias decisiones de producto:

- la empresa se presenta antes que el inventario;
- cada sede conserva identidad propia;
- la experiencia no debe parecer un marketplace;
- las acciones de disponibilidad representan una consulta, no una reserva confirmada;
- los datos no confirmados permanecen identificados como provisionales;
- la arquitectura debe permitir incorporar persistencia y operación real sin rehacer completamente la experiencia pública.

### El registro

Cada propiedad recibe un número permanente y no reutilizable: `001`, `002`, `003`, `004` y así sucesivamente. Los estados conceptuales son detectada, en estudio, negociación, en obra y abierta. Solo Casa Raíz `001` representa hoy una propiedad activa conceptual; `002`–`004` son entradas DEMO para validar el producto.

---

## Stack técnico

| Área | Tecnologías |
| --- | --- |
| Framework | Next.js 16 |
| Frontend | React 19 |
| Lenguaje | TypeScript |
| Estilos | Tailwind CSS 4 |
| Arquitectura web | App Router |
| Testing | Vitest, Testing Library |
| E2E | Playwright |
| Calidad | ESLint, TypeScript strict |
| Gestión de paquetes | npm |
| Control de versiones | Git, GitHub |

---

## Arquitectura actual

Stay Flow utiliza Next.js con App Router.

```text
src/
├── app/
├── components/
├── lib/
├── mocks/
├── styles/
└── types/

docs/
e2e/
```

### `src/app`

Contiene rutas, layouts y composición principal de la aplicación.

### `src/components`

Agrupa componentes públicos, administrativos, de consulta y UI.

### `src/lib`

Contiene utilidades y límites de infraestructura.

### `src/mocks`

Centraliza datos e información provisional utilizados durante esta etapa.

### `src/styles`

Contiene tokens visuales y estilos globales.

### `src/types`

Contratos TypeScript compartidos.

### `docs`

Mantiene documentación viva de producto, arquitectura y decisiones.

### `e2e`

Contiene pruebas funcionales y responsive mediante Playwright.

---

## Enfoque con Next.js

El proyecto utiliza:

- App Router;
- Server Components por defecto;
- Client Components únicamente cuando se necesita interacción;
- rutas dinámicas para las sedes;
- TypeScript en modo estricto.

La intención es mantener una base sencilla y escalable antes de incorporar infraestructura adicional.

---

## Rutas actuales

| Ruta | Función |
| --- | --- |
| `/` | Vista Pen “La Colección” y El registro |
| `/casas/[slug]` | Estado diferido de la ficha Pen; implementación completa en Fase 2 |
| `/solicitar-estancia` | Estado diferido de la solicitud Pen; formulario completo en Fase 2 |
| `/admin` | Shell Pen con navegación y selector de propiedad |
| `/sedes`, `/sedes/[slug]` | Experiencia pública anterior, pendiente de migración |
| `/reservar`, `/contacto` | Flujos anteriores conservados mientras avanza la migración |

---

## Consulta por WhatsApp

En esta fase no existe un motor de reservas.

El formulario:

- valida los datos ingresados;
- estructura la información de la consulta;
- prepara un mensaje;
- abre WhatsApp para continuar la conversación.

La consulta no se almacena actualmente en una base de datos.

---

## Datos simulados

La aplicación utiliza mocks para mantener aislada la información provisional.

Actualmente pueden ser provisionales:

- nombre de la empresa;
- nombres de sedes;
- ubicación;
- fotografías;
- moneda;
- tarifas;
- inventario;
- políticas;
- datos de contacto.

Esta decisión evita convertir información de demostración en datos aparentemente reales.

---

## Estado de infraestructura

En esta etapa no se han incorporado:

- Supabase;
- base de datos;
- autenticación;
- pagos;
- reservas persistentes;
- sincronización con terceros.

La prioridad actual es cerrar producto, experiencia visual y flujo antes de definir la infraestructura productiva.

---

## Testing

El proyecto incluye pruebas unitarias, de componentes y E2E.

Ejecutar pruebas:

```bash
npm test
```

Modo watch:

```bash
npm run test:watch
```

Pruebas E2E:

```bash
npm run test:e2e
```

Playwright puede requerir la instalación previa de Chromium:

```bash
npx playwright install chromium
```

---

## Calidad y verificación

El proyecto dispone de scripts para:

```bash
npm run lint
npm run typecheck
npm test
npm run build
npm run test:e2e
```

Esto permite revisar:

- linting;
- tipos;
- pruebas;
- build;
- comportamiento funcional.

---

## Desarrollo local

Instalar dependencias:

```bash
npm install
```

Ejecutar en desarrollo:

```bash
npm run dev
```

Abrir:

```text
http://localhost:3000
```

Generar build:

```bash
npm run build
```

Ejecutar build:

```bash
npm start
```

---

## Diseño y experiencia

La referencia oficial de producto y diseño es [`design/casa-raiz-product.pen`](design/casa-raiz-product.pen). Pen reemplaza a Umbral, que permanece únicamente como antecedente histórico.

La foundation implementada usa tokens semánticos `--cr-*`, Fraunces para marca y números del registro, Inter para interfaz, campos cálidos claros, tinta oscura, reglas finas, terracota contenida y el sidebar administrativo aprobado. Atiende a:

- jerarquía visual;
- navegación;
- identidad de cada sede;
- experiencia móvil;
- accesibilidad;
- estados de interacción;
- animaciones moderadas;
- `prefers-reduced-motion`.

El diseño está planteado para funcionar desde 320 px y contempla navegación por teclado, foco visible y objetivos táctiles adecuados.

---

## Documentación

Stay Flow mantiene documentación separada para decisiones de producto y diseño.

### Producto

[`PRODUCT.md`](PRODUCT.md)

Describe usuarios, propósito, posicionamiento, capacidades, restricciones y principios.

### Diseño

[`DESIGN.md`](DESIGN.md)

Documenta la dirección visual y reglas de interfaz.

### Documentación complementaria

Dentro de `docs/` se mantienen archivos como:

```text
PRODUCT_BRIEF.md
BUSINESS_RULES.md
INFORMATION_ARCHITECTURE.md
DECISIONS.md
```

Estos documentos ayudan a conservar decisiones de negocio y arquitectura antes de que el proyecto crezca.

---

## Estado del proyecto

### Implementado actualmente

- foundation visual y de producto Pen;
- tokens semánticos y primitivas UI Casa Raíz;
- tipos de dominio y mocks Casa Raíz marcados como DEMO;
- home Pen completa con header, hero, concepto, registro, Casa 001, habitaciones, reserva directa, captación y footer;
- estados diferidos para ficha de propiedad y solicitud de estancia;
- shell administrativo Pen sin métricas inventadas;
- imágenes provisionales locales bajo `public/images/casa-raiz/`;
- responsive verificado entre 320 × 568 y 1920 × 1080;
- índice de sedes;
- detalle dinámico por sede;
- consulta provisional;
- contacto;
- TypeScript estricto;
- pruebas unitarias y de componentes;
- pruebas E2E;
- documentación de producto y diseño.

### Pendiente

- ficha completa de Casa Raíz 001;
- solicitud de estancia completa;
- vistas administrativas A1–A5 y lógica operativa;
- datos reales aprobados por la clienta;
- fotografías reales;
- persistencia;
- autenticación;
- base de datos;
- disponibilidad real;
- reservas;
- operación administrativa completa;
- despliegue productivo;
- dominio final.

---

## Sobre el proyecto

Stay Flow es uno de mis proyectos más recientes y también mi primera experiencia construyendo un producto con Next.js.

El proyecto nació directamente de una necesidad de negocio y actualmente se desarrolla de forma progresiva, priorizando primero la definición del producto y la experiencia antes de incorporar infraestructura que todavía no es necesaria.

**Desarrollado por Jose Carlos Nieves Iguaran.**

---

## Autor

**Jose Carlos Nieves Iguaran**  
Estudiante de Análisis y Desarrollo de Software - SENA
