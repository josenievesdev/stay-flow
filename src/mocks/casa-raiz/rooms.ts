import { casaRaizMedia } from "@/mocks/casa-raiz/media";
import type { Rate, Room } from "@/types/casa-raiz";

/** DEMO DATA: names, inventory, availability and prices reproduce Pen only. */
export const casaRaizRooms = [
  {
    id: "room-patio-demo",
    propertyId: "property-001",
    publicName: "Dormitorio Patio",
    type: "shared",
    summary: "6 camas · baño compartido · taquilla y luz propia",
    capacity: 6,
    bedCount: 6,
    availabilityLabel: "4 camas libres",
    rateId: "rate-room-patio-demo",
    active: true,
    publishable: true,
    image: casaRaizMedia.roomPatio,
    classification: "demo",
  },
  {
    id: "room-terrace-demo",
    propertyId: "property-001",
    publicName: "Dormitorio Terraza",
    type: "shared",
    summary: "8 camas mixtas · baño compartido · vistas al tejado",
    capacity: 8,
    bedCount: 8,
    availabilityLabel: "2 camas libres",
    rateId: "rate-room-terrace-demo",
    active: true,
    publishable: true,
    image: casaRaizMedia.roomTerrace,
    classification: "demo",
  },
  {
    id: "room-staircase-demo",
    propertyId: "property-001",
    publicName: "Habitación Escalera",
    type: "private",
    summary: "Cama doble · baño propio · balcón a la calle",
    capacity: 2,
    bedCount: 1,
    availabilityLabel: "1 disponible",
    rateId: "rate-room-staircase-demo",
    active: true,
    publishable: true,
    image: casaRaizMedia.roomStaircase,
    classification: "demo",
  },
] as const satisfies readonly Room[];

export const casaRaizRates = [
  {
    id: "rate-room-patio-demo",
    roomId: "room-patio-demo",
    amount: 22,
    currency: "EUR",
    unitLabel: "/ cama / noche",
    classification: "demo",
  },
  {
    id: "rate-room-terrace-demo",
    roomId: "room-terrace-demo",
    amount: 19,
    currency: "EUR",
    unitLabel: "/ cama / noche",
    classification: "demo",
  },
  {
    id: "rate-room-staircase-demo",
    roomId: "room-staircase-demo",
    amount: 65,
    currency: "EUR",
    unitLabel: "/ noche",
    classification: "demo",
  },
] as const satisfies readonly Rate[];

export function getDemoRate(rateId: string): Rate {
  const rate = casaRaizRates.find((entry) => entry.id === rateId);
  if (!rate) throw new Error(`Missing DEMO rate: ${rateId}`);
  return rate;
}
