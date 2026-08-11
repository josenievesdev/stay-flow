import type { PropertyImage } from "@/types/casa-raiz";

const image = (
  id: string,
  src: string,
  alt: string,
  width: number,
  height: number,
  objectPosition = "center",
): PropertyImage => ({
  id,
  src,
  alt,
  width,
  height,
  objectPosition,
  classification: "demo",
});

/** DEMO: provisional local photography used only to evaluate the Pen implementation. */
export const casaRaizMedia = {
  collectionHero: image(
    "collection-hero",
    "/images/casa-raiz/public/collection-hero.jpg",
    "Interior provisional de una casa con madera y luz cálida",
    2400,
    1600,
    "center 48%",
  ),
  propertyMain: image(
    "property-001-main",
    "/images/casa-raiz/properties/property-001-main.jpg",
    "Sala común provisional con materiales naturales",
    1600,
    1080,
    "center 56%",
  ),
  sharedRoom: image(
    "room-shared",
    "/images/casa-raiz/rooms/shared-room.jpg",
    "Habitación compartida provisional con literas de madera",
    1500,
    1000,
  ),
  privateRoom: image(
    "room-private",
    "/images/casa-raiz/rooms/private-room.jpg",
    "Habitación privada provisional con luz natural",
    1500,
    1000,
  ),
  superiorRoom: image(
    "room-superior",
    "/images/casa-raiz/rooms/superior-room.jpg",
    "Habitación superior provisional con madera y zona de estar",
    1500,
    1000,
    "center 55%",
  ),
  directStay: image(
    "direct-stay",
    "/images/casa-raiz/public/direct-stay.jpg",
    "Personas compartiendo una mesa en una fotografía provisional",
    2400,
    1600,
    "center 52%",
  ),
} as const;
