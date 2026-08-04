import type { InquiryData, InquiryErrors } from "@/types/public";

import { getTodayIso, isValidIsoDate } from "@/lib/dates/iso-date";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^\+?[\d\s().-]+$/;

function readString(formData: FormData, field: string): string {
  const value = formData.get(field);
  return typeof value === "string" ? value.trim() : "";
}

export function parseInquiryFormData(formData: FormData): InquiryData {
  const guests = Number(readString(formData, "guests"));

  return {
    property: readString(formData, "property"),
    checkIn: readString(formData, "checkIn"),
    checkOut: readString(formData, "checkOut"),
    guests,
    roomType: readString(formData, "roomType"),
    name: readString(formData, "name"),
    phone: readString(formData, "phone"),
    email: readString(formData, "email"),
    message: readString(formData, "message"),
    acceptsPrivacy: formData.get("acceptsPrivacy") === "on",
  };
}

export function validateInquiry(
  data: InquiryData,
  minimumCheckIn = getTodayIso(),
): InquiryErrors {
  const errors: InquiryErrors = {};

  if (!data.property) {
    errors.property = "Selecciona una sede.";
  }

  if (!isValidIsoDate(data.checkIn)) {
    errors.checkIn = "Indica una fecha de entrada válida.";
  } else if (data.checkIn < minimumCheckIn) {
    errors.checkIn = "La fecha de entrada no puede estar en el pasado.";
  }

  if (!isValidIsoDate(data.checkOut)) {
    errors.checkOut = "Indica una fecha de salida válida.";
  }

  if (
    !errors.checkIn &&
    !errors.checkOut &&
    Date.parse(`${data.checkOut}T00:00:00Z`) <=
      Date.parse(`${data.checkIn}T00:00:00Z`)
  ) {
    errors.checkOut = "La salida debe ser posterior a la entrada.";
  }

  if (!Number.isInteger(data.guests) || data.guests < 1) {
    errors.guests = "Selecciona una cantidad válida de huéspedes.";
  }

  if (!data.roomType) {
    errors.roomType = "Selecciona un tipo de habitación.";
  }

  if (data.name.trim().length < 2) {
    errors.name = "Escribe tu nombre completo.";
  }

  const phoneDigits = data.phone.replace(/\D/g, "");
  if (
    !PHONE_PATTERN.test(data.phone) ||
    phoneDigits.length < 7 ||
    phoneDigits.length > 15
  ) {
    errors.phone = "Escribe un teléfono válido con código de país.";
  }

  if (data.email && !EMAIL_PATTERN.test(data.email)) {
    errors.email = "Escribe un correo válido o deja el campo vacío.";
  }

  if (data.message.length > 1000) {
    errors.message = "El mensaje no puede superar 1000 caracteres.";
  }

  if (!data.acceptsPrivacy) {
    errors.acceptsPrivacy = "Acepta la política de datos para continuar.";
  }

  return errors;
}
