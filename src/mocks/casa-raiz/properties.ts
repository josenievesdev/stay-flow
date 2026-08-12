import { casaRaizMedia } from "@/mocks/casa-raiz/media";
import type { Property } from "@/types/casa-raiz";

/**
 * DEMO DATA: 001 is the founding-property concept. Every concrete location,
 * date, capacity, service and photograph remains pending confirmation.
 */
export const casaRaizProperties = [
  {
    id: "property-001",
    registryNumber: "001",
    slug: "casa-raiz-001",
    publicName: "Casa Raíz 001",
    status: "open",
    location: { label: "Centro histórico" },
    summary:
      "Una casa de tres plantas alrededor de un patio. Cocina abierta hasta medianoche, terraza en la última planta y una escalera de la que estamos algo enamorados.",
    registryMeta: "Centro histórico · Compartidas y privadas · Recepción 24 h",
    active: true,
    publishable: true,
    registryImage: casaRaizMedia.registry001,
    images: [
      casaRaizMedia.propertyPatio,
      casaRaizMedia.propertyKitchen,
      casaRaizMedia.propertyTerrace,
    ],
    facts: [
      { label: "Habitaciones", value: "4 privadas · 3 compartidas" },
      { label: "Capacidad", value: "28 huéspedes" },
      { label: "Desde", value: "22 € / noche" },
      { label: "Estancia mínima", value: "1 noche" },
      { label: "Recepción", value: "24 h" },
    ],
    classification: "provisional",
  },
  {
    id: "property-002-demo",
    registryNumber: "002",
    slug: "casa-demo-002",
    publicName: "Casa Raíz 002",
    status: "in_renovation",
    location: { label: "Frente al mar" },
    summary: "Apertura prevista · fecha por confirmar",
    registryMeta: "Frente al mar · Apertura prevista · fecha por confirmar",
    active: false,
    publishable: false,
    registryImage: casaRaizMedia.registry002,
    images: [],
    facts: [],
    classification: "demo",
  },
  {
    id: "property-003-demo",
    registryNumber: "003",
    slug: "casa-demo-003",
    publicName: "Casa Raíz 003",
    status: "in_study",
    location: { label: "Sierra" },
    summary: "Edificio en negociación",
    registryMeta: "Sierra · Edificio en negociación",
    active: false,
    publishable: false,
    registryImage: casaRaizMedia.registry003,
    images: [],
    facts: [],
    classification: "demo",
  },
  {
    id: "property-004-demo",
    registryNumber: "004",
    slug: "casa-demo-004",
    publicName: "Casa Raíz 004",
    status: "detected",
    location: { label: "Sin edificio" },
    summary: "Todavía sin edificio. Una entrada de demostración para el futuro del registro.",
    registryMeta: "Sin edificio · búsqueda demostrativa",
    active: false,
    publishable: false,
    images: [],
    facts: [],
    classification: "demo",
  },
] as const satisfies readonly Property[];

export const foundingProperty = casaRaizProperties[0];

export function getCasaRaizPropertyBySlug(slug: string): Property | undefined {
  return casaRaizProperties.find((property) => property.slug === slug && property.publishable);
}
