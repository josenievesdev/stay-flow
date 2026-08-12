export const casaRaizPublicContent = {
  brand: {
    name: "Casa Raíz",
    descriptor: "Colección de hostales",
  },
  navigation: [
    { label: "La colección", href: "/#registro", mobile: true },
    { label: "Concepto", href: "/#concepto", mobile: false },
    { label: "Casa 001", href: "/#casa-001", mobile: true },
    { label: "Diario", href: "/#diario", mobile: true },
  ],
  primaryAction: { label: "Solicitar estancia", href: "/solicitar-estancia" },
  hero: {
    eyebrow: "Una casa abierta · dos en camino",
    title: "Una casa echa raíz.\nDespués otra.",
    description:
      "Compramos casas con historia y las convertimos en hostales donde apetece quedarse un día más. Hoy tenemos una. El plan es tener muchas.",
    scrollLabel: "Recorrer la colección",
  },
  manifesto: {
    index: "(01)",
    label: "El concepto",
    title: "No hacemos hoteles. Recuperamos casas que ya tenían vida y las volvemos a llenar.",
    description:
      "Cada Casa Raíz conserva el nombre del barrio, la escalera original y las manías del edificio. Lo que se repite entre una casa y otra no es la decoración: es la forma de recibir. La misma cocina abierta, el mismo desayuno largo, la misma persona que te dice dónde comer de verdad.",
    principles: [
      {
        title: "Casas, no cadenas",
        description:
          "Compramos edificios con historia en barrios que ya funcionan. Nada de obra nueva a las afueras.",
      },
      {
        title: "Precio honesto",
        description:
          "Cama en compartida o habitación privada. El mismo precio que verías en cualquier plataforma, sin comisión de por medio.",
      },
      {
        title: "Trato directo",
        description:
          "Escribes, te responde una persona del equipo de la casa. Por WhatsApp, en el idioma que quieras.",
      },
    ],
  },
  registry: {
    index: "(02)",
    label: "El registro",
    title:
      "Cada casa entra al registro con un número. Ese número no se reutiliza nunca.",
    count: "03",
    countLabel: "casas en el registro",
    activeAction: "Ver la casa",
    pendingAction: "Avisarme",
    studyAction: "Seguir el proceso",
    futureText:
      "Todavía sin edificio. Si conoces una casa que merezca entrar en el registro, escríbenos.",
  },
  property: {
    index: "(03)",
    label: "La casa abierta",
    subtitle: "Centro histórico · edificio de 1920 rehabilitado en 2025",
    actionLabel: "Ver ficha completa",
    roomsTitle: "Dónde dormir",
    roomsAction: "Las 7 habitaciones",
  },
  directBooking: {
    index: "(04)",
    label: "Reservar",
    title: "Sin intermediarios, sin comisión,\ncon una persona al otro lado.",
    description:
      "Dinos qué buscas y seguimos por WhatsApp. Confirmamos disponibilidad, te contamos lo que no sale en las fotos y cerramos la reserva contigo.",
    fields: [
      { label: "Casa", value: "Casa Raíz 001" },
      { label: "Llegada", value: "Añadir fecha" },
      { label: "Salida", value: "Añadir fecha" },
      { label: "Huéspedes", value: "2 personas" },
      { label: "Alojamiento", value: "Indiferente" },
    ],
    actionLabel: "Empezar solicitud",
    steps: [
      {
        index: "01",
        title: "Eliges casa y fechas",
        description: "Te enseñamos qué hay libre en esos días y a qué precio.",
      },
      {
        index: "02",
        title: "Envías la solicitud",
        description: "No pagas nada online. Solo dejas tus datos y lo que necesitas.",
      },
      {
        index: "03",
        title: "Seguimos por WhatsApp",
        description: "Te escribe el equipo de la casa en menos de 24 h para cerrarlo todo.",
      },
    ],
  },
  footer: {
    title: "¿Conoces una casa que\nmerezca ser la 004?",
    description:
      "Buscamos edificios con carácter en barrios vivos. Escríbenos y lo miramos.",
    journalLabel: "El diario de la colección",
    journalPlaceholder: "tu correo",
    journalNote: "Una carta cada vez que una casa cambia de estado. Nada más.",
    groups: [
      {
        label: "Colección",
        links: [
          { label: "Casa 001", href: "/casas/casa-raiz-001" },
          { label: "Casa 002", href: "/#registro" },
          { label: "Casa 003", href: "/#registro" },
          { label: "Proponer edificio", href: "/#diario" },
        ],
      },
      {
        label: "Estancias",
        links: [
          { label: "Habitaciones", href: "/#habitaciones" },
          { label: "Precios", href: "/solicitar-estancia" },
          { label: "Solicitar estancia", href: "/solicitar-estancia" },
          { label: "Grupos", href: "/solicitar-estancia?tipo=grupo" },
        ],
      },
      {
        label: "Casa Raíz",
        links: [
          { label: "Concepto", href: "/#concepto" },
          { label: "Diario", href: "/#diario" },
          { label: "Trabaja con nosotros", href: "/#diario" },
          { label: "Contacto", href: "/#diario" },
        ],
      },
    ],
    legal: ["Instagram", "WhatsApp", "Aviso legal", "Privacidad"],
    copyright: "© Casa Raíz · Colección de hostales · Contenido de muestra",
  },
  propertyPage: {
    backLabel: "Volver a la colección",
    intro:
      "La casa fundadora abre la colección. Esta ficha prepara su arquitectura con contenido y fotografías demostrativas hasta confirmar el inventario real.",
    demoNotice:
      "Toda ubicación, fecha, capacidad, tarifa, servicio y fotografía de esta ficha es DEMO.",
  },
  stayRequestPage: {
    eyebrow: "Solicitud directa · Demo",
    title: "Solicitar estancia",
    description:
      "Cuéntanos qué buscas. Esta foundation prepara el flujo de Pen, pero todavía no envía ni guarda datos.",
    notice:
      "La solicitud inicia una conversación. No confirma disponibilidad ni una reserva.",
    submitLabel: "Envío disponible en Fase 2",
    roomTypeOptions: [
      { label: "Indiferente", value: "" },
      { label: "Compartida", value: "shared" },
      { label: "Privada", value: "private" },
      { label: "Superior", value: "suite" },
    ],
  },
} as const;
