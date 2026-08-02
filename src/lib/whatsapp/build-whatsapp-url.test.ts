import { describe, expect, it } from "vitest";

import {
  buildInquiryMessage,
  buildWhatsAppUrl,
} from "@/lib/whatsapp/build-whatsapp-url";
import type { InquiryData } from "@/types/public";

const inquiry: InquiryData = {
  property: "casa-raiz-centro",
  checkIn: "2026-08-14",
  checkOut: "2026-08-17",
  guests: 2,
  roomType: "private-room",
  name: "Andrea Pérez",
  phone: "+34 612 345 678",
  email: "andrea@example.com",
  message: "Preferimos una habitación tranquila.",
  acceptsPrivacy: true,
};

describe("buildInquiryMessage", () => {
  it("builds a structured message with the non-confirmation notice", () => {
    expect(
      buildInquiryMessage({
        inquiry,
        propertyLabel: "Casa Raíz Centro",
        roomTypeLabel: "Habitación privada",
      }),
    ).toBe(
      [
        "Solicitud de estancia · Casa Raíz",
        "",
        "Sede: Casa Raíz Centro",
        "Entrada: 14 de agosto de 2026",
        "Salida: 17 de agosto de 2026",
        "Huéspedes: 2",
        "Habitación: Habitación privada",
        "",
        "Nombre: Andrea Pérez",
        "Teléfono: +34 612 345 678",
        "Correo: andrea@example.com",
        "",
        "Mensaje: Preferimos una habitación tranquila.",
        "",
        "Esta es una consulta; todavía no confirma una reserva.",
      ].join("\n"),
    );
  });

  it("omits empty optional fields", () => {
    const message = buildInquiryMessage({
      inquiry: { ...inquiry, email: "", message: "" },
      propertyLabel: "Casa Raíz Centro",
      roomTypeLabel: "Habitación privada",
    });

    expect(message).not.toContain("Correo:");
    expect(message).not.toContain("Mensaje:");
  });
});

describe("buildWhatsAppUrl", () => {
  it("normalizes the phone and percent-encodes the message", () => {
    const result = buildWhatsAppUrl({
      phoneE164: "+1 (555) 010-2345",
      isProvisional: true,
      message: "Consulta con acentos\ny espacios",
      runtime: "test",
    });

    expect(result.ok).toBe(true);
    if (result.ok) {
      const url = new URL(result.url);
      expect(url.pathname).toBe("/15550102345");
      expect(url.searchParams.get("text")).toBe("Consulta con acentos\ny espacios");
    }
  });

  it("blocks provisional contact details in production", () => {
    expect(
      buildWhatsAppUrl({
        phoneE164: "15550102345",
        isProvisional: true,
        message: "Consulta",
        runtime: "production",
      }),
    ).toEqual({ ok: false, reason: "provisional-production" });
  });

  it("allows verified numbers and rejects invalid lengths", () => {
    expect(
      buildWhatsAppUrl({
        phoneE164: "15550102345",
        isProvisional: false,
        message: "Consulta",
        runtime: "production",
      }).ok,
    ).toBe(true);
    expect(
      buildWhatsAppUrl({
        phoneE164: "1234567",
        isProvisional: false,
        message: "Consulta",
        runtime: "test",
      }),
    ).toEqual({ ok: false, reason: "invalid-phone" });
  });
});
