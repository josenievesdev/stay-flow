import type { CompanyContent } from "@/types/public";
import { stitchMedia } from "@/mocks/media";

export const companyContent = {
  brand: {
    name: "Casa Raíz",
    descriptor: "Colección de hostales",
    provisionalLabel: "Identidad provisional",
  },
  navigation: [
    { label: "Sedes", href: "/#sedes" },
    {
      label: "Habitaciones",
      href: "/#habitaciones",
    },
    {
      label: "Experiencias",
      href: "/#experiencias",
    },
    { label: "Contacto", href: "/contacto" },
  ],
  bookingCta: { label: "Consultar fechas", href: "/reservar" },
  hero: {
    kicker: "Hostales con identidad local",
    title: "Quédate cerca de lo que viniste a vivir.",
    description:
      "Habitaciones, espacios compartidos y experiencias para descubrir cada destino a tu ritmo.",
    image: stitchMedia.communalHero,
    imageLabel: "Hospitalidad local contemporánea",
    primaryCtaLabel: "Consultar fechas",
    exploreLabel: "Conocer la sede",
  },
  identity: {
    title: "Una colección que comienza con una casa y está preparada para crecer.",
    indicators: [
      { id: "active", label: "01 sede activa" },
      { id: "growth", label: "Nuevas sedes en desarrollo" },
      { id: "rooms", label: "Habitaciones privadas y compartidas" },
      { id: "direct", label: "Reserva directa" },
    ],
  },
  homeProperties: {
    title: "Encuentra tu próxima casa.",
    statusLabel: "Sede activa",
    exploreLabel: "Explorar sede",
    provisionalLabel: "Información, imagen y tarifa provisionales",
  },
  manifesto: {
    lead:
      "Convertimos propiedades con historia en lugares para quedarse, encontrarse y descubrir cada ciudad desde adentro.",
    supporting:
      "No buscamos que todas las casas se parezcan. Buscamos que compartan una manera atenta de recibir y una relación honesta con el lugar que habitan.",
    image: {
      src: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1500&q=86",
      alt: "Sala de líneas cálidas, madera y vegetación iluminada por luz natural",
    },
    imageCaption: "Espacios vividos, no escenarios intercambiables.",
  },
  collection: {
    label: "Nuestra colección",
    title: "Una casa activa. Las siguientes, en preparación.",
    introduction:
      "Cada sede nace de una propiedad concreta y conserva su propio ritmo. La colección crece sin borrar lo local.",
    activeLabel: "Abierta · información provisional",
    propertyLinkLabel: "Conocer esta sede",
    bookingLinkLabel: "Consultar disponibilidad",
    upcoming: {
      sequence: "02",
      status: "Próxima apertura",
      title: "El próximo capítulo todavía no tiene dirección pública.",
      description:
        "La colección está preparada para sumar una nueva propiedad cuando exista información confirmada.",
      note: "Ciudad, inmueble y fecha pendientes de confirmar con la cliente.",
    },
  },
  founder: {
    chapterLabel: "Capítulo fundador",
    title: "La primera casa define una forma de recibir, no una fórmula para repetir.",
    paragraphs: [
      "La sede inicial reúne descanso, conversación y una mirada cercana al barrio. Es el punto de partida para entender cómo puede crecer la colección.",
      "Las futuras casas compartirán criterios de hospitalidad, pero responderán a su propia arquitectura, comunidad y destino.",
    ],
    facts: [
      { label: "Colección", value: "Sede 01" },
      { label: "Estado", value: "Activa" },
      { label: "Ubicación", value: "Por confirmar" },
    ],
    linkLabel: "Entrar a la sede fundadora",
  },
  philosophy: {
    label: "Nuestra forma de estar",
    title: "La experiencia empieza fuera de la habitación.",
    introduction:
      "Diseñamos cada casa para que el destino no se vea desde lejos: se conversa, se camina y se comparte.",
    image: {
      src: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1600&q=86",
      alt: "Grupo de amistades caminando juntas al atardecer",
    },
    principles: [
      {
        id: "neighborhood",
        title: "Entrar por el barrio",
        description:
          "Las recomendaciones nacen de la vida cercana, no de una lista genérica de atracciones.",
      },
      {
        id: "hosts",
        title: "Ser recibido por personas",
        description:
          "La tecnología ordena la experiencia; la hospitalidad sigue ocurriendo de persona a persona.",
      },
      {
        id: "identity",
        title: "Habitar una casa irrepetible",
        description:
          "La arquitectura y los materiales de cada propiedad orientan su carácter, no una plantilla central.",
      },
      {
        id: "shared-space",
        title: "Dejar espacio para coincidir",
        description:
          "Mesas, patios y salas facilitan encuentros sin convertir la convivencia en obligación.",
      },
    ],
  },
  directBooking: {
    label: "Reserva directa",
    title: "Una conversación clara antes de llegar.",
    description:
      "La consulta directa permite entender el viaje, explicar las condiciones y encontrar la opción adecuada sin prometer disponibilidad que aún no fue verificada.",
    benefits: [
      {
        id: "direct",
        title: "Hablas con la casa",
        description: "La consulta llega al equipo sin intermediarios.",
        icon: "message",
      },
      {
        id: "context",
        title: "Recibes contexto real",
        description: "Fechas, espacios y condiciones se responden de forma directa.",
        icon: "check",
      },
      {
        id: "fit",
        title: "Encuentras el mejor encaje",
        description: "La recomendación considera la forma concreta de viajar.",
        icon: "calendar",
      },
    ],
    cta: { label: "Iniciar una consulta", href: "/reservar" },
  },
  footer: {
    statement: "Colección de hostales",
    contactLabel: "Contacto",
    groups: [
      {
        id: "explore",
        title: "Explorar",
        links: [
          { label: "Sedes", href: "/#sedes" },
          { label: "Habitaciones", href: "/#habitaciones" },
          { label: "Experiencias", href: "/#experiencias" },
          { label: "Contacto", href: "/contacto" },
        ],
      },
      {
        id: "contact",
        title: "Contacto",
        links: [
          { label: "WhatsApp", href: "/contacto#canales" },
          { label: "Teléfono", href: "/contacto#canales" },
          { label: "Correo", href: "/contacto#canales" },
        ],
      },
      {
        id: "legal",
        title: "Legal",
        links: [
          { label: "Política de privacidad", href: "/contacto#politica-datos" },
          { label: "Términos y condiciones", href: "/contacto" },
          { label: "Administración", href: "/admin" },
        ],
      },
    ],
    legal: "© 2026 Casa Raíz. Todos los derechos reservados.",
    demoNotice:
      "Fotografías, ubicación, contacto y tarifas son provisionales.",
  },
  photographyNotice:
    "Fotografía provisional de referencia. Sustituir por producción propia antes del lanzamiento.",
} as const satisfies CompanyContent;
