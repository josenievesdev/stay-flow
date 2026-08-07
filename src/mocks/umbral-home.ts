import { umbralImage } from "@/mocks/umbral-media";
import type { UmbralHomeContent } from "@/types/public";

export const umbralHomeContent = {
  brand: {
    name: "Casa Raíz",
    descriptor: "Colección de hostales",
    provisionalLabel: "Identidad provisional",
  },
  navigation: [
    { label: "La sede", href: "/#sede" },
    { label: "Habitaciones", href: "/#habitaciones" },
    { label: "La colección", href: "/#coleccion" },
  ],
  footerNavigation: [
    { label: "La sede", href: "/#sede" },
    { label: "Habitaciones", href: "/#habitaciones" },
    { label: "La colección", href: "/#coleccion" },
    { label: "Contacto", href: "/#contacto" },
  ],
  hero: {
    status: "Sede 01 · Casa Raíz Centro · Abierta",
    titleLines: ["Entrar es la mitad", "del viaje."],
    description:
      "Una colección de hostales que empieza por una casa. Hoy abierta; mañana, unas cuantas más.",
    image: umbralImage("hero", {
      alt: "Interior provisional de hostal con madera y luz cálida",
      objectPosition: "center 48%",
    }),
  },
  introduction: {
    label: "Casa Raíz",
    statement: "Abrimos casas donde apetece quedarse un día más.",
    facts: [
      { label: "Sedes abiertas", value: "01" },
      { label: "Formas de quedarse", value: "03" },
      { label: "Reserva", value: "Por conversación" },
    ],
  },
  property: {
    label: "Sede activa",
    status: "Abierta",
    name: "Casa Raíz Centro",
    description:
      "La primera casa de la colección. Habitaciones compartidas y privadas bajo el mismo techo.",
    href: "/sedes/casa-raiz-centro",
    facts: [
      { label: "Ubicación", value: "Ubicación por confirmar" },
      { label: "Tarifa", value: "Tarifa por confirmar" },
      {
        label: "Habitaciones",
        value: "Compartida · Privada · Privada superior",
      },
    ],
    images: [
      umbralImage("sedeComun", {
        alt: "Sala común provisional con materiales naturales",
        objectPosition: "center 56%",
      }),
      umbralImage("sedeDetalle", {
        alt: "Detalle provisional de una sala cálida",
      }),
      umbralImage("sedeHabitacion", {
        alt: "Habitación privada provisional con textiles neutros",
        objectPosition: "center 62%",
      }),
    ],
  },
  rooms: [
    {
      code: "A",
      id: "shared-room",
      name: "Compartida",
      tariffLabel: "Tarifa por confirmar",
      image: umbralImage("habitacionCompartida", {
        alt: "Habitación compartida provisional con literas de madera",
      }),
    },
    {
      code: "B",
      id: "private-room",
      name: "Privada",
      tariffLabel: "Tarifa por confirmar",
      image: umbralImage("habitacionPrivada", {
        alt: "Habitación privada provisional con luz natural",
      }),
    },
    {
      code: "C",
      id: "superior-room",
      name: "Privada superior",
      tariffLabel: "Tarifa por confirmar",
      image: umbralImage("habitacionSuperior", {
        alt: "Habitación superior provisional con madera y zona de estar",
        objectPosition: "center 55%",
      }),
    },
  ],
  experience: {
    statement: "La casa se explica sola cuando entras.",
    image: umbralImage("experiencia", {
      alt: "Personas compartiendo una mesa en una fotografía provisional",
      objectPosition: "center 52%",
    }),
  },
  collection: {
    label: "La colección",
    title: "Una casa hoy. Se escribe despacio.",
    description:
      "Cada sede entra en la colección cuando abre. Sin anuncios anticipados.",
    active: {
      sequence: "01",
      status: "Abierta",
      name: "Casa Raíz Centro",
      location: "Ubicación por confirmar",
      href: "/sedes/casa-raiz-centro",
      image: umbralImage("coleccionSede01", {
        alt: "Interior provisional de la primera sede",
        objectPosition: "center 58%",
      }),
    },
    future: [
      {
        sequence: "02",
        status: "En preparación",
        name: "Próxima sede",
        location: "Por anunciar",
      },
      {
        sequence: "03",
        status: "Sitio reservado",
        name: "—",
        location: "—",
      },
    ],
  },
  closing: {
    title: "¿Miramos fechas juntos?",
    bookingLabel: "Consultar fechas",
    whatsappLabel: "Hablar por WhatsApp",
  },
  booking: {
    monthLabel: "septiembre",
    days: Array.from({ length: 28 }, (_, index) => index + 1),
    defaultGuests: 2,
    minimumGuests: 1,
    maximumGuests: 8,
    propertyLabel: "Casa Raíz Centro",
    tariffLabel: "Por confirmar",
  },
  footer: {
    disclaimer:
      "La consulta de fechas no confirma la reserva; se confirma en la conversación.",
  },
  menuImage: umbralImage("indice", {
    alt: "Sala provisional de la sede con luz natural",
    objectPosition: "center 54%",
  }),
  whatsappMessage:
    "Hola, quiero consultar fechas para Casa Raíz Centro. Entiendo que esta conversación no confirma una reserva.",
} as const satisfies UmbralHomeContent;
