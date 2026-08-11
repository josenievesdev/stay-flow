import { casaRaizMedia } from "@/mocks/casa-raiz/media";
import type { Property } from "@/types/casa-raiz";

/**
 * DEMO DATA: only registry 001 represents the founding property concept.
 * Locations and all entries from 002 onward are product demonstrations.
 */
export const casaRaizProperties = [
  {
    id: "property-001",
    registryNumber: "001",
    slug: "casa-raiz-001",
    publicName: "Casa Raíz 001",
    status: "open",
    location: { label: "Ubicación por confirmar" },
    summary:
      "La casa fundadora de la colección. Sus datos operativos, ubicación y fotografías siguen siendo provisionales.",
    active: true,
    publishable: true,
    images: [casaRaizMedia.propertyMain, casaRaizMedia.collectionHero],
    classification: "provisional",
  },
  {
    id: "property-002-demo",
    registryNumber: "002",
    slug: "casa-demo-002",
    publicName: "Casa demo 002",
    status: "detected",
    location: { label: "Localización demo" },
    summary: "Entrada demostrativa para evaluar el crecimiento del registro.",
    active: false,
    publishable: false,
    images: [],
    classification: "demo",
  },
  {
    id: "property-003-demo",
    registryNumber: "003",
    slug: "casa-demo-003",
    publicName: "Casa demo 003",
    status: "in_study",
    location: { label: "Localización demo" },
    summary: "Entrada demostrativa para evaluar estados previos a la apertura.",
    active: false,
    publishable: false,
    images: [],
    classification: "demo",
  },
  {
    id: "property-004-demo",
    registryNumber: "004",
    slug: "casa-demo-004",
    publicName: "Casa demo 004",
    status: "negotiating",
    location: { label: "Localización demo" },
    summary: "Entrada demostrativa, sin correspondencia con una propiedad real.",
    active: false,
    publishable: false,
    images: [],
    classification: "demo",
  },
] as const satisfies readonly Property[];

export const foundingProperty = casaRaizProperties[0];

export function getCasaRaizPropertyBySlug(slug: string): Property | undefined {
  return casaRaizProperties.find((property) => property.slug === slug && property.publishable);
}
