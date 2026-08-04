"use client";

import { type FormEvent } from "react";

import { Icon } from "@/components/ui/icon";
import { displayDateToIso, formatDateInput } from "@/lib/dates/display-date";
import { usePublicOverlay } from "@/components/public/public-chrome";
import type { PropertyOption } from "@/types/public";

const guestOptions = [
  { value: "1", label: "1 huésped" },
  { value: "2", label: "2 huéspedes" },
  { value: "3", label: "3 huéspedes" },
  { value: "4", label: "4 huéspedes" },
  { value: "5", label: "5 o más huéspedes" },
] as const;

interface AvailabilityBarProps {
  readonly properties: readonly PropertyOption[];
}

export function AvailabilityBar({ properties }: AvailabilityBarProps) {
  const { isHydrated, openBooking } = usePublicOverlay();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    if (!isHydrated) {
      return;
    }

    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    openBooking({
      property: String(formData.get("sede") ?? ""),
      checkIn: displayDateToIso(String(formData.get("entrada") ?? "")),
      checkOut: displayDateToIso(String(formData.get("salida") ?? "")),
      guests: String(formData.get("huespedes") ?? "1"),
    });
  };

  return (
    <form
      action="/reservar"
      aria-label="Consultar disponibilidad"
      className="availability-bar"
      method="get"
      onSubmit={handleSubmit}
    >
      <label className="availability-field availability-property">
        <span>Sede</span>
        <select autoComplete="off" defaultValue="" name="sede" required>
          <option disabled value="">
            Selecciona una sede
          </option>
          {properties.map((property) => (
            <option key={property.value} value={property.value}>
              {property.label}
            </option>
          ))}
        </select>
      </label>

      <label className="availability-field">
        <span>Entrada</span>
        <input
          autoComplete="off"
          inputMode="numeric"
          maxLength={10}
          name="entrada"
          onChange={(event) => {
            event.currentTarget.value = formatDateInput(event.currentTarget.value);
          }}
          pattern="[0-9]{2}/[0-9]{2}/[0-9]{4}"
          placeholder="dd/mm/aaaa"
          required
          type="text"
        />
      </label>

      <label className="availability-field">
        <span>Salida</span>
        <input
          autoComplete="off"
          inputMode="numeric"
          maxLength={10}
          name="salida"
          onChange={(event) => {
            event.currentTarget.value = formatDateInput(event.currentTarget.value);
          }}
          pattern="[0-9]{2}/[0-9]{2}/[0-9]{4}"
          placeholder="dd/mm/aaaa"
          required
          type="text"
        />
      </label>

      <label className="availability-field availability-guests">
        <span>Huéspedes</span>
        <select autoComplete="off" defaultValue="1" name="huespedes" required>
          {guestOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>

      <button aria-label="Consultar fechas" className="availability-submit" type="submit">
        <Icon name="arrow-right" size={18} />
        <span>Consultar</span>
      </button>
    </form>
  );
}
