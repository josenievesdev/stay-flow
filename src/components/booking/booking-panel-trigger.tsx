"use client";

import { BookingCTA } from "@/components/ui/button";
import { usePublicOverlay } from "@/components/public/public-chrome";

interface BookingPanelTriggerProps {
  readonly className?: string;
  readonly label: string;
  readonly property?: string;
}

export function BookingPanelTrigger({
  className = "",
  label,
  property,
}: BookingPanelTriggerProps) {
  const { isHydrated, openBooking } = usePublicOverlay();

  return (
    <BookingCTA
      className={className}
      disabled={!isHydrated}
      onClick={() => openBooking({ property })}
    >
      {label}
    </BookingCTA>
  );
}
