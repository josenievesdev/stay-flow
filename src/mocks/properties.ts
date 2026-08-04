import type { PropertyContent } from "@/types/public";
import type { ActivePropertySummary } from "@/types/public";
import { stitchMedia } from "@/mocks/media";

export const properties = [
  {
    id: "property-001",
    slug: "casa-raiz-centro",
    sequence: "01",
    status: "active",
    statusLabel: "Sede activa · datos provisionales",
    name: "Casa Raíz Centro",
    locationLabel: "Ubicación por confirmar",
    signature: "Primera sede de la colección",
    summary:
      "Esta será la primera sede de la colección. Su ubicación, servicios y características están pendientes de confirmación.",
    cardImage: {
      src: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1600&q=86",
      alt: "Sala cálida con textiles naturales y una butaca roja junto a la ventana",
    },
    hero: {
      kicker: "Sede activa · información provisional",
      title: "Casa Raíz Centro",
      description:
        "Esta será la primera sede de la colección. Su ubicación, servicios y características están pendientes de confirmación.",
      image: {
        src: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=2200&q=88",
        alt: "Interior de hostal con estructura oscura, madera y camas compartidas",
      },
      backLabel: "Volver a todas las sedes",
    },
    introduction: {
      label: "Información provisional",
      title: "Los detalles de la primera sede están por confirmar.",
      description:
        "La ubicación, los servicios y las características se publicarán cuando hayan sido confirmados.",
      paragraphs: [
        "Casa Raíz Centro es el nombre provisional de la primera sede de la colección.",
        "Las fotografías actuales son referencias visuales y no representan todavía una propiedad definitiva.",
      ],
      image: {
        src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1500&q=86",
        alt: "Sala luminosa con plantas, sillones y materiales naturales",
      },
      imageCaption: "Fotografía provisional de referencia.",
      facts: [
        { value: "Por confirmar", label: "Ubicación" },
        { value: "Por confirmar", label: "Servicios" },
        { value: "Por confirmar", label: "Características" },
      ],
    },
    roomsSection: {
      label: "Tipos previstos",
      title: "Habitaciones compartidas y privadas.",
      description:
        "Las capacidades, camas, baños, servicios y características están pendientes de confirmación.",
    },
    rooms: [
      {
        id: "shared-room",
        name: "Compartida",
        category: "Compartida",
        description: "Características por confirmar.",
        image: {
          src: "https://images.unsplash.com/photo-1520277739336-7bf67edfa768?auto=format&fit=crop&w=1200&q=84",
          alt: "Habitación compartida con literas de madera y cortinas individuales",
        },
        capacity: "Capacidad por confirmar",
        bedType: "Camas por confirmar",
        priceFrom: null,
        features: ["Características por confirmar"],
      },
      {
        id: "private-room",
        name: "Privada",
        category: "Privada",
        description: "Características por confirmar.",
        image: {
          src: "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1200&q=84",
          alt: "Habitación privada luminosa con textiles blancos y acentos cálidos",
        },
        capacity: "Capacidad por confirmar",
        bedType: "Camas por confirmar",
        priceFrom: null,
        features: ["Características por confirmar"],
      },
      {
        id: "large-room",
        name: "Privada superior",
        category: "Privada superior",
        description: "Características por confirmar.",
        image: {
          src: "https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1200&q=84",
          alt: "Habitación superior con cama doble, escritorio y zona de estar",
        },
        capacity: "Capacidad por confirmar",
        bedType: "Camas por confirmar",
        priceFrom: null,
        features: ["Características por confirmar"],
      },
    ],
    pricing: {
      currency: "USD",
      locale: "es-US",
      fromLabel: "Desde",
      perNightLabel: "/ noche",
      provisionalLabel: "Tarifa por confirmar",
    },
    amenitiesSection: {
      label: "Servicios",
      title: "Servicios por confirmar.",
      description: "La lista de servicios se publicará cuando haya sido validada.",
    },
    amenities: [],
    experience: {
      label: "Experiencia local",
      title: "Experiencias por confirmar.",
      description:
        "La programación y las recomendaciones locales se confirmarán junto con la ubicación de la sede.",
      quote: "La información se publicará cuando haya sido confirmada.",
      image: {
        src: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=1500&q=86",
        alt: "Grupo de personas compartiendo comida alrededor de una mesa",
      },
      highlights: [],
    },
    gallery: {
      label: "Atmósfera provisional",
      title: "Referencias fotográficas provisionales.",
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
      label: "Ubicación",
      title: "Ubicación por confirmar.",
      description: "La dirección y la información de llegada todavía no están disponibles.",
      address: "Ubicación por confirmar",
      details: [
        { label: "Entorno", value: "Por confirmar" },
        { label: "Transporte", value: "Por confirmar" },
        { label: "Llegada", value: "Por confirmar" },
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

export const activePropertySummary = {
  name: "Casa Raíz Centro",
  slug: "casa-raiz-centro",
  statusLabel: "Sede activa",
  locationLabel: "Ubicación por confirmar",
  description:
    "Esta será la primera sede de la colección. Su ubicación, servicios y características están pendientes de confirmación.",
  tariffLabel: "Tarifa por confirmar",
  featuresLabel: "Características por confirmar",
  image: stitchMedia.propertyCourtyard,
} as const satisfies ActivePropertySummary;
