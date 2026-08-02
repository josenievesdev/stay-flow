import { describe, expect, it } from "vitest";

import { validateAvailabilityQuery } from "@/lib/validation/availability-query";

const minimumCheckIn = "2026-08-01";

describe("validateAvailabilityQuery", () => {
  it("accepts a valid date range and guest count", () => {
    expect(
      validateAvailabilityQuery(
        {
          checkIn: "2026-08-14",
          checkOut: "2026-08-17",
          guests: 2,
        },
        minimumCheckIn,
      ),
    ).toEqual({ valid: true });
  });

  it("rejects checkout on or before check-in", () => {
    for (const checkOut of ["2026-08-17", "2026-08-16"]) {
      const result = validateAvailabilityQuery(
        { checkIn: "2026-08-17", checkOut, guests: 1 },
        minimumCheckIn,
      );

      expect(result).toEqual({
        valid: false,
        errors: { checkOut: "La salida debe ser posterior a la entrada." },
      });
    }
  });

  it("rejects malformed and impossible calendar dates", () => {
    expect(
      validateAvailabilityQuery(
        { checkIn: "2026-02-30", checkOut: "not-a-date", guests: 2 },
        minimumCheckIn,
      ),
    ).toEqual({
      valid: false,
      errors: {
        checkIn: "La fecha de entrada no es válida.",
        checkOut: "La fecha de salida no es válida.",
      },
    });
  });

  it("rejects past dates and invalid guest counts", () => {
    expect(
      validateAvailabilityQuery(
        { checkIn: "2026-07-31", checkOut: "2026-08-02", guests: 0 },
        minimumCheckIn,
      ),
    ).toEqual({
      valid: false,
      errors: {
        checkIn: "La entrada no puede estar en el pasado.",
        guests: "Selecciona una cantidad válida de huéspedes.",
      },
    });
  });
});
