import Link from "next/link";

import { BookingPanelTrigger } from "@/components/booking/booking-panel-trigger";
import { Icon } from "@/components/ui/icon";
import type { HomeContent } from "@/types/public";

interface FinalBookingCTAProps {
  readonly content: HomeContent["finalBooking"];
}

export function FinalBookingCTA({ content }: FinalBookingCTAProps) {
  return (
    <section aria-labelledby="final-booking-title" className="final-booking" id="final-booking-cta">
      <div className="final-booking-inner">
        <h2 id="final-booking-title">{content.title}</h2>
        <p>{content.description}</p>
        <div className="final-booking-actions">
          <BookingPanelTrigger label={content.primaryLabel} />
          <Link href="/contacto#consulta">
            <Icon name="message" size={17} />
            {content.secondaryLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
