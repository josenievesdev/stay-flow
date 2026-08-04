import type { ReactNode } from "react";

interface BookingMobileSheetProps {
  readonly children: ReactNode;
}

export function BookingMobileSheet({ children }: BookingMobileSheetProps) {
  return <div className="booking-mobile-sheet">{children}</div>;
}
