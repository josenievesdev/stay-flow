import type { InquiryData } from "@/types/public";

interface InquiryMessageOptions {
  readonly inquiry: InquiryData;
  readonly propertyLabel: string;
  readonly roomTypeLabel: string;
}

interface WhatsAppUrlOptions {
  readonly phoneE164: string;
  readonly message: string;
  readonly isProvisional: boolean;
  readonly runtime?: "development" | "production" | "test";
}

export type WhatsAppUrlResult =
  | { readonly ok: true; readonly url: string }
  | { readonly ok: false; readonly reason: "invalid-phone" | "provisional-production" };

function formatDate(value: string): string {
  return new Intl.DateTimeFormat("es", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${value}T00:00:00Z`));
}

export function buildInquiryMessage({
  inquiry,
  propertyLabel,
  roomTypeLabel,
}: InquiryMessageOptions): string {
  const lines = [
    "Solicitud de estancia · Casa Raíz",
    "",
    `Sede: ${propertyLabel}`,
    `Entrada: ${formatDate(inquiry.checkIn)}`,
    `Salida: ${formatDate(inquiry.checkOut)}`,
    `Huéspedes: ${inquiry.guests}`,
    `Habitación: ${roomTypeLabel}`,
    "",
    `Nombre: ${inquiry.name}`,
    `Teléfono: ${inquiry.phone}`,
  ];

  if (inquiry.email) {
    lines.push(`Correo: ${inquiry.email}`);
  }

  if (inquiry.message) {
    lines.push("", `Mensaje: ${inquiry.message}`);
  }

  lines.push("", "Esta es una consulta; todavía no confirma una reserva.");

  return lines.join("\n");
}

export function buildWhatsAppUrl({
  phoneE164,
  message,
  isProvisional,
  runtime = process.env.NODE_ENV,
}: WhatsAppUrlOptions): WhatsAppUrlResult {
  const phoneDigits = phoneE164.replace(/\D/g, "");

  if (phoneDigits.length < 8 || phoneDigits.length > 15) {
    return { ok: false, reason: "invalid-phone" };
  }

  if (runtime === "production" && isProvisional) {
    return { ok: false, reason: "provisional-production" };
  }

  return {
    ok: true,
    url: `https://wa.me/${phoneDigits}?text=${encodeURIComponent(message)}`,
  };
}
