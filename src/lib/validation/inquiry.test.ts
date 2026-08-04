import { describe, expect, it } from "vitest";

import { parseInquiryFormData, validateInquiry } from "@/lib/validation/inquiry";
import type { InquiryData } from "@/types/public";

const validInquiry: InquiryData = {
  property: "casa-raiz-centro",
  checkIn: "2026-08-14",
  checkOut: "2026-08-17",
  guests: 2,
  roomType: "private-room",
  name: "Andrea Pérez",
  phone: "+34 612 345 678",
  email: "andrea@example.com",
  message: "Llegaré por la tarde.",
  acceptsPrivacy: true,
};

describe("parseInquiryFormData", () => {
  it("trims strings, parses guests and reads privacy consent", () => {
    const formData = new FormData();
    formData.set("property", " casa-raiz-centro ");
    formData.set("checkIn", "2026-08-14");
    formData.set("checkOut", "2026-08-17");
    formData.set("guests", "2");
    formData.set("roomType", "private-room");
    formData.set("name", " Andrea Pérez ");
    formData.set("phone", " +34 612 345 678 ");
    formData.set("email", " andrea@example.com ");
    formData.set("message", " Llegaré por la tarde. ");
    formData.set("acceptsPrivacy", "on");

    expect(parseInquiryFormData(formData)).toEqual(validInquiry);
  });
});

describe("validateInquiry", () => {
  it("accepts a complete inquiry", () => {
    expect(validateInquiry(validInquiry, "2026-08-01")).toEqual({});
  });

  it("rejects a name made only of whitespace", () => {
    const errors = validateInquiry(
      { ...validInquiry, name: "  " },
      "2026-08-01",
    );

    expect(errors.name).toBe("Escribe tu nombre completo.");
  });

  it("rejects impossible, past and reversed dates", () => {
    expect(
      validateInquiry(
        { ...validInquiry, checkIn: "2026-02-30", checkOut: "2026-08-17" },
        "2026-08-01",
      ).checkIn,
    ).toBe("Indica una fecha de entrada válida.");

    expect(
      validateInquiry(
        { ...validInquiry, checkIn: "2026-07-31", checkOut: "2026-08-17" },
        "2026-08-01",
      ).checkIn,
    ).toBe("La fecha de entrada no puede estar en el pasado.");

    expect(
      validateInquiry(
        { ...validInquiry, checkOut: "2026-08-13" },
        "2026-08-01",
      ).checkOut,
    ).toBe("La salida debe ser posterior a la entrada.");
  });

  it("rejects letters in phone numbers and malformed optional email", () => {
    const errors = validateInquiry(
      { ...validInquiry, phone: "llámame 612345678", email: "correo-inválido" },
      "2026-08-01",
    );

    expect(errors.phone).toBe("Escribe un teléfono válido con código de país.");
    expect(errors.email).toBe("Escribe un correo válido o deja el campo vacío.");
  });

  it("enforces guest, message and privacy boundaries", () => {
    const errors = validateInquiry(
      {
        ...validInquiry,
        guests: 0,
        message: "a".repeat(1001),
        acceptsPrivacy: false,
      },
      "2026-08-01",
    );

    expect(errors.guests).toBe("Selecciona una cantidad válida de huéspedes.");
    expect(errors.message).toBe("El mensaje no puede superar 1000 caracteres.");
    expect(errors.acceptsPrivacy).toBe(
      "Acepta la política de datos para continuar.",
    );
  });
});
