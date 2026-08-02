import type { PropertyContent } from "@/types/public";

export const properties = [
  {
    id: "property-001",
    slug: "casa-raiz-centro",
    sequence: "01",
    status: "active",
    statusLabel: "Sede activa · datos provisionales",
    name: "Casa Raíz Centro",
    locationLabel: "Barrio y ciudad por confirmar",
    signature: "Una casa abierta al barrio",
    summary:
      "La sede fundadora combina habitaciones compartidas y privadas con espacios para conversar, descansar y descubrir el destino de cerca.",
    cardImage: {
      src: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1600&q=86",
      alt: "Sala cálida con textiles naturales y una butaca roja junto a la ventana",
    },
    hero: {
      kicker: "Sede 01 · Capítulo fundador",
      title: "Una casa para llegar. Un barrio para descubrir.",
      description:
        "Habitaciones serenas, espacios compartidos y una manera cercana de entrar en la vida local.",
      image: {
        src: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=2200&q=88",
        alt: "Interior de hostal con estructura oscura, madera y camas compartidas",
      },
      backLabel: "Volver a todas las sedes",
    },
    introduction: {
      label: "La casa",
      title: "Un refugio local para quienes todavía quieren dejarse sorprender.",
      description:
        "Hospitalidad sencilla, diseño con intención y una forma más cercana de conocer el lugar.",
      paragraphs: [
        "Casa Raíz Centro recupera el espíritu de las casas compartidas: puertas abiertas, desayunos sin prisa y recomendaciones que no aparecen en las guías.",
        "Esta sede es el punto de partida de una colección de hostales con personalidad propia y una misma manera de recibir.",
      ],
      image: {
        src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1500&q=86",
        alt: "Sala luminosa con plantas, sillones y materiales naturales",
      },
      imageCaption: "Espacios para estar, conversar y bajar el ritmo.",
      facts: [
        { value: "01", label: "Sede de la colección" },
        { value: "Mixta", label: "Habitaciones" },
        { value: "Local", label: "Mirada del destino" },
      ],
    },
    roomsSection: {
      label: "Dormir bien",
      title: "Habitaciones para distintas maneras de viajar.",
      description:
        "Compartidas o privadas, todas priorizan el descanso y los pequeños detalles. Tipologías y capacidades pendientes de confirmación.",
    },
    rooms: [
      {
        id: "shared-room",
        name: "La Compartida",
        category: "Cama en habitación compartida",
        description:
          "Una opción social y tranquila, con cortina individual, luz de lectura y casillero personal.",
        image: {
          src: "https://images.unsplash.com/photo-1520277739336-7bf67edfa768?auto=format&fit=crop&w=1200&q=84",
          alt: "Habitación compartida con literas de madera y cortinas individuales",
        },
        capacity: "Hasta 6 personas",
        bedType: "Cama individual",
        priceFrom: 24,
        features: ["Casillero", "Luz individual", "Baño compartido"],
      },
      {
        id: "private-room",
        name: "La Serena",
        category: "Habitación privada",
        description:
          "Un cuarto silencioso para dos, con baño propio y una atmósfera serena al final del día.",
        image: {
          src: "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1200&q=84",
          alt: "Habitación privada luminosa con textiles blancos y acentos cálidos",
        },
        capacity: "Hasta 2 personas",
        bedType: "Cama doble",
        priceFrom: 68,
        features: ["Baño privado", "Escritorio", "Ventilación natural"],
      },
      {
        id: "large-room",
        name: "La Amplia",
        category: "Privada superior",
        description:
          "Más espacio, una zona de estar y el lugar perfecto para empezar la mañana sin apuros.",
        image: {
          src: "https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1200&q=84",
          alt: "Habitación superior con cama doble, escritorio y zona de estar",
        },
        capacity: "Hasta 2 personas",
        bedType: "Cama queen",
        priceFrom: 86,
        features: ["Zona de estar", "Baño privado", "Desayuno incluido"],
      },
    ],
    pricing: {
      currency: "USD",
      locale: "es-US",
      fromLabel: "Desde",
      perNightLabel: "/ noche",
      provisionalLabel: "Tarifa demostrativa",
    },
    amenitiesSection: {
      label: "Servicios de la casa",
      title: "Lo esencial acompaña; la experiencia ocurre alrededor.",
      description:
        "Servicios provisionales pensados para que la estancia fluya, sin convertirlos en la historia principal.",
    },
    amenities: [
      {
        id: "wifi",
        name: "Wi-Fi rápido",
        description: "Conexión estable en habitaciones y zonas comunes.",
        icon: "wifi",
      },
      {
        id: "breakfast",
        name: "Desayuno de la casa",
        description: "Ingredientes sencillos y sabores de productores cercanos.",
        icon: "coffee",
      },
      {
        id: "kitchen",
        name: "Cocina compartida",
        description: "Equipada para preparar algo rápido o cocinar en grupo.",
        icon: "utensils",
      },
      {
        id: "reception",
        name: "Recepción cercana",
        description: "Orientación y apoyo para resolver lo que surja.",
        icon: "message",
      },
      {
        id: "lockers",
        name: "Casilleros seguros",
        description: "Espacio individual para guardar pertenencias.",
        icon: "lock",
      },
      {
        id: "showers",
        name: "Duchas con agua caliente",
        description: "Baños cómodos y cuidados durante todo el día.",
        icon: "shower",
      },
    ],
    experience: {
      label: "Vivir el lugar",
      title: "No vienes solo a dormir. Vienes a encontrarte con algo nuevo.",
      description:
        "La casa conecta a viajeros, anfitriones y proyectos locales a través de recorridos, sobremesas y encuentros pequeños.",
      quote:
        "Cada recomendación debería sentirse como la que te daría alguien que vive aquí.",
      image: {
        src: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=1500&q=86",
        alt: "Grupo de personas compartiendo comida alrededor de una mesa",
      },
      highlights: ["Caminatas de barrio", "Cocina local", "Agenda cultural"],
    },
    gallery: {
      label: "Atmósfera provisional",
      title: "Una casa que se siente habitada.",
      description:
        "Referencias visuales de luz, materiales y encuentros. No representan todavía la propiedad definitiva.",
      images: [
        {
          id: "shared-table",
          src: "https://images.unsplash.com/photo-1533777324565-a040eb52facd?auto=format&fit=crop&w=1500&q=84",
          alt: "Mesa compartida con platos coloridos y bebidas frescas",
        },
        {
          id: "warm-lounge",
          src: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=84",
          alt: "Sala cálida con madera, plantas y luz lateral",
        },
        {
          id: "bright-lounge",
          src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=84",
          alt: "Espacio compartido luminoso con asientos y vegetación",
        },
        {
          id: "common-space",
          src: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=1200&q=84",
          alt: "Salón amplio con mesas y plantas bajo luz natural",
        },
        {
          id: "people-dining",
          src: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=1200&q=84",
          alt: "Personas conversando mientras comparten una comida",
        },
      ],
    },
    location: {
      label: "Desde aquí",
      title: "Cerca de la vida cotidiana del destino.",
      description:
        "La sede se proyecta en un sector caminable y conectado. Los datos concretos se publicarán cuando estén confirmados.",
      address: "Barrio y ciudad pendientes de confirmar",
      details: [
        { label: "A pie", value: "Comercio y vida local cercanos" },
        { label: "Transporte", value: "Conexiones por definir" },
        { label: "Llegada", value: "Indicaciones por confirmar" },
      ],
      mapLabel: "Ubicación de la sede 01",
      mapNote: "Mapa ilustrativo · dirección por definir",
    },
  },
] as const satisfies readonly PropertyContent[];

export const foundingProperty = properties[0];

export function getPropertyBySlug(slug: string): PropertyContent | undefined {
  return properties.find((property) => property.slug === slug);
}

export const propertyOptions = properties.map((property) => ({
  value: property.slug,
  label: property.name,
}));
