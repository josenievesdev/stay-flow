import { casaRaizMedia } from "@/mocks/casa-raiz/media";
import type { Bed, Rate, Room } from "@/types/casa-raiz";

/** DEMO DATA: room names, capacities, beds and rates are not confirmed inventory. */
export const casaRaizRooms = [
  {
    id: "room-shared-demo",
    propertyId: "property-001",
    publicName: "La compartida",
    type: "shared",
    summary: "Un formato de habitación de demostración para estancias compartidas.",
    capacity: null,
    bedCount: null,
    active: true,
    publishable: true,
    image: casaRaizMedia.sharedRoom,
    classification: "demo",
  },
  {
    id: "room-private-demo",
    propertyId: "property-001",
    publicName: "La privada",
    type: "private",
    summary: "Un formato de habitación de demostración para una estancia privada.",
    capacity: null,
    bedCount: null,
    active: true,
    publishable: true,
    image: casaRaizMedia.privateRoom,
    classification: "demo",
  },
  {
    id: "room-superior-demo",
    propertyId: "property-001",
    publicName: "La amplia",
    type: "suite",
    summary: "Un formato superior de demostración; características por confirmar.",
    capacity: null,
    bedCount: null,
    active: true,
    publishable: true,
    image: casaRaizMedia.superiorRoom,
    classification: "demo",
  },
] as const satisfies readonly Room[];

export const casaRaizBeds = [] as const satisfies readonly Bed[];
export const casaRaizRates = [] as const satisfies readonly Rate[];
