"use client";

import { BookingCTA } from "@/components/ui/button";
import { usePublicOverlay } from "@/components/public/public-chrome";
import type { BookingPanelDefaults } from "@/types/public";

interface BookingPanelTriggerProps {
  readonly ariaLabel?: string;
  readonly className?: string;
  readonly defaults?: BookingPanelDefaults;
  readonly fullWidth?: boolean;
  readonly label: string;
  readonly property?: string;
}

export function BookingPanelTrigger({
  ariaLabel,
  className = "",
  defaults,
  fullWidth = false,
  label,
  property,
}: BookingPanelTriggerProps) {
  const { isHydrated, openBooking } = usePublicOverlay();
  const resolvedDefaults = { ...defaults, property: property ?? defaults?.property };

  return (
    <form
      action="/reservar"
      className={`booking-trigger-form ${fullWidth ? "is-full-width" : ""}`}
      method="get"
      onSubmit={(event) => {
        if (!isHydrated) {
          return;
        }
        event.preventDefault();
        openBooking(resolvedDefaults);
      }}
    >
      {resolvedDefaults.property ? (
        <input name="sede" type="hidden" value={resolvedDefaults.property} />
      ) : null}
      {resolvedDefaults.checkIn ? (
        <input name="entrada" type="hidden" value={resolvedDefaults.checkIn} />
      ) : null}
      {resolvedDefaults.checkOut ? (
        <input name="salida" type="hidden" value={resolvedDefaults.checkOut} />
      ) : null}
      {resolvedDefaults.guests ? (
        <input name="huespedes" type="hidden" value={resolvedDefaults.guests} />
      ) : null}
      {resolvedDefaults.roomType ? (
        <input name="habitacion" type="hidden" value={resolvedDefaults.roomType} />
      ) : null}
      <BookingCTA aria-label={ariaLabel} className={className} fullWidth={fullWidth} type="submit">
        {label}
      </BookingCTA>
    </form>
  );
}
