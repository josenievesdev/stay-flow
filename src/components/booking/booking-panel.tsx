"use client";

import { useRef, useState, type FormEvent } from "react";

import { BookingCTA } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { getTodayIso } from "@/lib/dates/iso-date";
import {
  validateAvailabilityQuery,
  type AvailabilityErrors,
} from "@/lib/validation/availability-query";
import type {
  BookingContent,
  BookingPanelDefaults,
  PropertyOption,
} from "@/types/public";

interface BookingPanelProps {
  readonly content: BookingContent["panel"];
  readonly defaults?: BookingPanelDefaults;
  readonly onContinue: () => void;
  readonly properties: readonly PropertyOption[];
}

export function BookingPanel({
  content,
  defaults = {},
  onContinue,
  properties,
}: BookingPanelProps) {
  const [errors, setErrors] = useState<AvailabilityErrors>({});
  const formRef = useRef<HTMLFormElement>(null);
  const propertyOptions = [{ value: "", label: "Selecciona una sede" }, ...properties];
  const minimumCheckIn = getTodayIso();

  const clearError = (field: keyof AvailabilityErrors) => {
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    const formData = new FormData(event.currentTarget);
    const result = validateAvailabilityQuery(
      {
        checkIn: String(formData.get("entrada") ?? ""),
        checkOut: String(formData.get("salida") ?? ""),
        guests: Number(formData.get("huespedes")),
      },
      minimumCheckIn,
    );

    if (!result.valid) {
      event.preventDefault();
      setErrors(result.errors);
      const firstInvalidField = (["checkIn", "checkOut", "guests"] as const).find(
        (field) => result.errors[field],
      );

      requestAnimationFrame(() => {
        formRef.current
          ?.querySelector<HTMLElement>(`[data-availability-field="${firstInvalidField}"]`)
          ?.focus();
      });
      return;
    }

    setErrors({});
    onContinue();
  };

  return (
    <div className="px-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] pt-5 sm:px-8 sm:pb-8">
      <div className="max-w-xl">
        <p className="text-xs font-bold uppercase tracking-[0.12em] text-accent">
          Disponibilidad
        </p>
        <h2 className="mt-3 font-display text-3xl leading-tight" id="booking-panel-title">
          {content.title}
        </h2>
        <p className="mt-3 max-w-md text-sm leading-6 text-muted">{content.description}</p>
      </div>

      <form
        action="/reservar"
        className="mt-7 grid gap-4 sm:grid-cols-2"
        method="get"
        onSubmit={handleSubmit}
        ref={formRef}
      >
        <Select
          autoComplete="off"
          defaultValue={defaults.property ?? ""}
          id="panel-property"
          label={content.propertyLabel}
          name="sede"
          options={propertyOptions}
          required
        />
        <Select
          defaultValue="2"
          error={errors.guests}
          data-availability-field="guests"
          id="panel-guests"
          label={content.guestsLabel}
          name="huespedes"
          options={[
            { value: "1", label: "1 huésped" },
            { value: "2", label: "2 huéspedes" },
            { value: "3", label: "3 huéspedes" },
            { value: "4", label: "4 huéspedes" },
            { value: "5", label: "5+ huéspedes" },
          ]}
          required
          onChange={() => clearError("guests")}
        />
        <Input
          autoComplete="off"
          data-availability-field="checkIn"
          error={errors.checkIn}
          id="panel-check-in"
          label={content.checkInLabel}
          name="entrada"
          min={minimumCheckIn}
          onChange={() => {
            clearError("checkIn");
            clearError("checkOut");
          }}
          required
          type="date"
        />
        <Input
          autoComplete="off"
          data-availability-field="checkOut"
          error={errors.checkOut}
          id="panel-check-out"
          label={content.checkOutLabel}
          name="salida"
          min={minimumCheckIn}
          onChange={() => clearError("checkOut")}
          required
          type="date"
        />
        <BookingCTA className="mt-1 sm:col-span-2" fullWidth type="submit">
          {content.continueLabel}
        </BookingCTA>
      </form>
    </div>
  );
}
