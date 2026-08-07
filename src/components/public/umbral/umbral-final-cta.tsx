"use client";

import { useUmbralHome } from "@/components/public/umbral/umbral-home-shell";
import { UmbralWhatsappLink } from "@/components/public/umbral/umbral-whatsapp-link";
import type { UmbralHomeContent } from "@/types/public";

interface UmbralFinalCtaProps {
  readonly content: UmbralHomeContent["closing"];
}

export function UmbralFinalCta({ content }: UmbralFinalCtaProps) {
  const { openBooking } = useUmbralHome();

  return (
    <section className="umbral-final-cta" id="contacto">
      <div className="umbral-content-width">
        <h2 data-umbral-reveal="up">{content.title}</h2>
        <div data-umbral-reveal="up" data-reveal-delay="140">
          <button onClick={() => openBooking()} type="button">
            {content.bookingLabel}
          </button>
          <UmbralWhatsappLink
            className="umbral-final-whatsapp"
            label={content.whatsappLabel}
          />
        </div>
      </div>
    </section>
  );
}
