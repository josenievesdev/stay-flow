import { isValidIsoDate } from "@/lib/dates/iso-date";

const DISPLAY_DATE_PATTERN = /^(\d{2})\/(\d{2})\/(\d{4})$/;

export function formatDateInput(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 8);
  const parts = [digits.slice(0, 2), digits.slice(2, 4), digits.slice(4, 8)].filter(Boolean);
  return parts.join("/");
}

export function displayDateToIso(value: string): string {
  const match = DISPLAY_DATE_PATTERN.exec(value.trim());

  if (!match) {
    return "";
  }

  const [, day, month, year] = match;
  const isoDate = `${year}-${month}-${day}`;
  return isValidIsoDate(isoDate) ? isoDate : "";
}

export function isoDateToDisplay(value: string): string {
  if (!isValidIsoDate(value)) {
    return "";
  }

  return new Intl.DateTimeFormat("es", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${value}T00:00:00Z`));
}
