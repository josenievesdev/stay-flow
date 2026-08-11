export const casaRaizPublicContent = {
  brand: {
    name: "Casa Raíz",
    descriptor: "Colección de casas",
  },
  navigation: [
    { label: "El registro", href: "/#registro" },
    { label: "Casa 001", href: "/#casa-001" },
    { label: "Habitaciones", href: "/#habitaciones" },
  ],
  primaryAction: { label: "Solicitar estancia", href: "/solicitar-estancia" },
  hero: {
    label: "Casa Raíz · El registro",
    title: "Una casa echa raíz. Después otra.",
    description:
      "Una colección que empieza por una casa y crece sin borrar su historia. Cada propiedad recibe un número permanente dentro del registro.",
    actionLabel: "Conocer el registro",
  },
  introduction: {
    label: "El sistema de la colección",
    title: "El número permanece. La casa evoluciona.",
    description:
      "Detectada, en estudio, en negociación, en obra o abierta: cada casa conserva su lugar y permite leer la colección completa a lo largo del tiempo.",
  },
  registry: {
    label: "El registro",
    title: "Todas las casas tienen un lugar.",
    description:
      "Solo Casa Raíz 001 representa hoy la sede fundadora. Las entradas 002–004 son datos de demostración para validar la interfaz.",
  },
  property: {
    label: "La casa fundadora",
    title: "Casa Raíz 001",
    actionLabel: "Ver la ficha de la casa",
  },
  rooms: {
    label: "Formas de quedarse · Demo",
    title: "Habitaciones dentro de la misma casa.",
    description:
      "Los nombres, capacidades, camas y fotografías son datos de demostración hasta que el inventario real sea confirmado.",
  },
  directStay: {
    label: "Reserva directa",
    title: "Hablar con la casa, sin intermediarios.",
    description:
      "Cuéntanos las fechas y el tipo de estancia que buscas. La solicitud abre una conversación y nunca confirma por sí sola una reserva.",
    actionLabel: "Solicitar una estancia",
  },
  propertyCapture: {
    label: "El registro sigue abierto",
    title: "¿Conoces una casa que debería echar raíz?",
    description:
      "La futura captación de propiedades formará parte de Casa Raíz. En esta fase, el contacto continúa por el canal general.",
    actionLabel: "Presentar una propiedad",
    href: "/contacto",
  },
  footer: {
    statement: "Una casa echa raíz. Después otra.",
    notice:
      "Implementación inicial con datos y fotografías provisionales o de demostración.",
    links: [
      { label: "El registro", href: "/#registro" },
      { label: "Casa 001", href: "/casas/casa-raiz-001" },
      { label: "Solicitar estancia", href: "/solicitar-estancia" },
      { label: "Consola", href: "/admin" },
    ],
  },
} as const;
