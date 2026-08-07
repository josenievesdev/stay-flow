"use client";

import { useRef } from "react";

import {
  UmbralBookingStepStatus,
  UmbralDateGrid,
  UmbralGuestStepper,
  UmbralRoomOptions,
} from "@/components/public/umbral/umbral-booking-controls";
import { useUmbralDialog } from "@/components/public/umbral/use-umbral-dialog";
import { useUmbralHome } from "@/components/public/umbral/umbral-home-shell";
import { UmbralWhatsappLink } from "@/components/public/umbral/umbral-whatsapp-link";

export function UmbralBookingMobileSheet() {
  const {
    bookingOpen,
    closeBooking,
    content,
    dateRangeLabel,
    presentation,
  } = useUmbralHome();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const sheetOpen = bookingOpen && presentation === "mobile";

  useUmbralDialog({
    closeDuration: 500,
    dialogRef,
    initialFocusRef: closeButtonRef,
    open: sheetOpen,
  });

  return (
    <dialog
      aria-describedby="umbral-booking-sheet-disclaimer"
      aria-labelledby="umbral-booking-sheet-title"
      className="umbral-booking-sheet-dialog"
      onCancel={(event) => {
        event.preventDefault();
        closeBooking();
      }}
      onClose={closeBooking}
      ref={dialogRef}
    >
      <section className="umbral-booking-sheet">
        <header>
          <h2 id="umbral-booking-sheet-title">
            Consulta · {content.booking.monthLabel}
          </h2>
          <button
            aria-label="Cerrar consulta"
            onClick={closeBooking}
            ref={closeButtonRef}
            type="button"
          >
            <span aria-hidden="true">×</span>
          </button>
        </header>

        <div className="umbral-booking-sheet-scroll">
          <UmbralBookingStepStatus />
          <UmbralDateGrid mobile />
          <UmbralRoomOptions stacked />
          <UmbralGuestStepper />
          <div className="umbral-sheet-date-summary">
            <span>Fechas</span>
            <strong>{dateRangeLabel}</strong>
          </div>
        </div>

        <footer>
          <UmbralWhatsappLink
            className="umbral-sheet-whatsapp"
            label="Seguir por WhatsApp"
            showPulse={false}
          />
          <p id="umbral-booking-sheet-disclaimer">
            No confirma la reserva. Seguimos en el chat.
          </p>
        </footer>
      </section>
    </dialog>
  );
}
