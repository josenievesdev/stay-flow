import type { RoomAvailability } from "@/types/casa-raiz";

/** DEMO DATA: real availability is intentionally absent until persistence exists. */
export const casaRaizAvailability = [] as const satisfies readonly RoomAvailability[];

export const availabilityNotice =
  "La solicitud inicia una conversación. No confirma disponibilidad ni una reserva.";
