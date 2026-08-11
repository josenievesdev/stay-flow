import type { ImageAsset } from "@/types/content";

// DEMO: local provisional photography shared only by surfaces awaiting migration.
// Replace every asset with licensed client photography before launch.
export const stitchMedia = {
  communalHero: {
    src: "/images/casa-raiz/public/collection-hero.jpg",
    alt: "Viajeros conversando y trabajando en una sala común luminosa",
    width: 512,
    height: 286,
  },
  sharedRoomDesktop: {
    src: "/images/casa-raiz/rooms/shared-room.jpg",
    alt: "Habitación compartida de madera iluminada por luz natural",
    width: 512,
    height: 279,
  },
  privateRoomDesktop: {
    src: "/images/casa-raiz/rooms/private-room.jpg",
    alt: "Habitación privada clara con textiles neutros",
    width: 512,
    height: 286,
  },
  superiorRoom: {
    src: "/images/casa-raiz/rooms/superior-room.jpg",
    alt: "Habitación privada amplia con madera y luz cálida",
    width: 512,
    height: 279,
  },
  localStreet: {
    src: "/images/casa-raiz/public/direct-stay.jpg",
    alt: "Calle peatonal con comercios y vida local al atardecer",
    width: 512,
    height: 343,
  },
  propertyCourtyard: {
    src: "/images/casa-raiz/properties/property-001-main.jpg",
    alt: "Patio compartido con arcos, vegetación y personas conversando",
    width: 253,
    height: 512,
  },
  sharedRoomMobile: {
    src: "/images/casa-raiz/rooms/shared-room.jpg",
    alt: "Viajeros en una habitación compartida de madera",
    width: 240,
    height: 512,
  },
  privateRoomMobile: {
    src: "/images/casa-raiz/rooms/private-room.jpg",
    alt: "Habitación privada luminosa con acabados cálidos",
    width: 512,
    height: 279,
  },
  bookingMobile: {
    src: "/images/casa-raiz/properties/property-001-main.jpg",
    alt: "Vestíbulo luminoso de una propiedad de hospedaje",
    width: 286,
    height: 512,
  },
} as const satisfies Record<string, ImageAsset>;
