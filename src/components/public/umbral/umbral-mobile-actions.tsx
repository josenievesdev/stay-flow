"use client";

import { useUmbralHome } from "@/components/public/umbral/umbral-home-shell";
import { UmbralWhatsappLink } from "@/components/public/umbral/umbral-whatsapp-link";

export function UmbralMobileActions() {
  const { bookingOpen, menuOpen, openBooking, presentation } = useUmbralHome();
  const overlayOpen = menuOpen || (bookingOpen && presentation === "mobile");

  return (
    <>
      <UmbralWhatsappLink
        className="umbral-floating-whatsapp"
        label="WhatsApp"
      />
      <aside
        aria-hidden={overlayOpen}
        className="umbral-mobile-actions"
        data-overlay-open={overlayOpen ? "true" : "false"}
        inert={overlayOpen ? true : undefined}
      >
        <button
          className="umbral-mobile-booking-button"
          onClick={() => openBooking()}
          type="button"
        >
          Consultar fechas
        </button>
        <UmbralWhatsappLink
          className="umbral-mobile-whatsapp"
          label="WhatsApp"
          showPulse={false}
        />
      </aside>
    </>
  );
}
