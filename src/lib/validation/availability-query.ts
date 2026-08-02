import { getTodayIso, isValidIsoDate } from "@/lib/dates/iso-date";

export interface AvailabilityQuery {
  readonly checkIn: string;
  readonly checkOut: string;
  readonly guests: number;
}

export interface AvailabilityErrors {
  checkIn?: string;
  checkOut?: string;
  guests?: string;
}

export type AvailabilityValidationResult =
  | { readonly valid: true }
  | { readonly valid: false; readonly errors: AvailabilityErrors };

export function validateAvailabilityQuery(
  query: AvailabilityQuery,
  minimumCheckIn = getTodayIso(),
): AvailabilityValidationResult {
  const errors: AvailabilityErrors = {};
  const validCheckIn = isValidIsoDate(query.checkIn);
  const validCheckOut = isValidIsoDate(query.checkOut);

  if (!validCheckIn) {
    errors.checkIn = "La fecha de entrada no es válida.";
  } else if (query.checkIn < minimumCheckIn) {
    errors.checkIn = "La entrada no puede estar en el pasado.";
  }

  if (!validCheckOut) {
    errors.checkOut = "La fecha de salida no es válida.";
  } else if (validCheckIn && query.checkOut <= query.checkIn) {
    errors.checkOut = "La salida debe ser posterior a la entrada.";
  }

  if (!Number.isInteger(query.guests) || query.guests < 1) {
    errors.guests = "Selecciona una cantidad válida de huéspedes.";
  }

  return Object.keys(errors).length === 0 ? { valid: true } : { valid: false, errors };
}
