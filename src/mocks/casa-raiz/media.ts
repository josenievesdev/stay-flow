import type { ImageAsset } from "@/types/casa-raiz";

function demoImage(
  id: string,
  src: string,
  alt: string,
  width: number,
  height: number,
  objectPosition = "center",
): ImageAsset {
  return {
    id,
    src,
    alt,
    width,
    height,
    objectPosition,
    classification: "demo",
  };
}

/** Local DEMO photography selected in the official Pen product file. */
export const casaRaizMedia = {
  collectionHeroDesktop: demoImage(
    "collection-hero-desktop",
    "/images/casa-raiz/public/collection-hero-desktop.jpg",
    "Patio ajardinado visto a través de un arco de piedra",
    1920,
    1280,
    "center 48%",
  ),
  collectionHeroMobile: demoImage(
    "collection-hero-mobile",
    "/images/casa-raiz/public/collection-hero-mobile.jpg",
    "Sendero entre vegetación en un patio interior",
    900,
    1200,
    "center 50%",
  ),
  registry001: demoImage(
    "registry-001",
    "/images/casa-raiz/properties/registry-001.jpg",
    "Fachada de una casa de la colección",
    900,
    600,
  ),
  registry002: demoImage(
    "registry-002-demo",
    "/images/casa-raiz/properties/registry-002-demo.jpg",
    "Edificio costero de demostración",
    720,
    480,
  ),
  registry003: demoImage(
    "registry-003-demo",
    "/images/casa-raiz/properties/registry-003-demo.jpg",
    "Casa de montaña de demostración",
    720,
    480,
  ),
  propertyPatio: demoImage(
    "casa-001-patio",
    "/images/casa-raiz/properties/casa-001-patio.jpg",
    "Patio interior de Casa Raíz 001",
    1600,
    1000,
    "center 52%",
  ),
  propertyKitchen: demoImage(
    "casa-001-cocina",
    "/images/casa-raiz/properties/casa-001-cocina.jpg",
    "Mesa preparada en la cocina común",
    1000,
    800,
    "center 54%",
  ),
  propertyTerrace: demoImage(
    "casa-001-terraza",
    "/images/casa-raiz/properties/casa-001-terraza.jpg",
    "Terraza y galería acristalada de la casa",
    1000,
    800,
    "center 50%",
  ),
  roomPatio: demoImage(
    "dormitorio-patio",
    "/images/casa-raiz/rooms/dormitorio-patio.jpg",
    "Dormitorio compartido con literas de madera",
    1000,
    750,
  ),
  roomTerrace: demoImage(
    "dormitorio-terraza",
    "/images/casa-raiz/rooms/dormitorio-terraza.jpg",
    "Dormitorio compartido junto a la terraza",
    1000,
    750,
  ),
  roomStaircase: demoImage(
    "habitacion-escalera",
    "/images/casa-raiz/rooms/habitacion-escalera.jpg",
    "Habitación privada con cabecero de madera",
    1000,
    750,
  ),
} as const;
