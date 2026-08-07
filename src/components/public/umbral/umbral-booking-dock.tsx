"use client";

import {
  UmbralBookingStepStatus,
  UmbralBookingSummary,
  UmbralDateGrid,
  UmbralGuestStepper,
  UmbralRoomOptions,
} from "@/components/public/umbral/umbral-booking-controls";
import { useUmbralHome } from "@/components/public/umbral/umbral-home-shell";
import { UmbralWhatsappLink } from "@/components/public/umbral/umbral-whatsapp-link";

export function UmbralBookingDock() {
  const {
    bookingOpen,
    bookingStep,
    closeBooking,
    content,
    dateRangeLabel,
    guests,
    openBooking,
    selectedRoom,
  } = useUmbralHome();
  const room = content.rooms.find((entry) => entry.id === selectedRoom) ?? content.rooms[0];
  const dateLabel = dateRangeLabel === "Por definir" ? "Elegir llegada y salida" : dateRangeLabel;
  const helpLabel = bookingStep === "departure" ? "Elige la salida" : "Llegada y salida";

  return (
    <section
      aria-label="Consulta de fechas"
      className="umbral-booking-dock"
      data-open={bookingOpen ? "true" : "false"}
    >
      <div className="umbral-dock-row">
        <div className="umbral-dock-label">
          <span>Consulta</span>
          <i aria-hidden="true" />
        </div>
        <button
          aria-controls="umbral-booking-dock-panel"
          aria-expanded={bookingOpen}
          className="umbral-dock-field umbral-dock-dates"
          onClick={() => openBooking()}
          type="button"
        >
          <strong>{dateLabel}</strong>
          <small>Fechas</small>
        </button>
        <button
          aria-controls="umbral-booking-dock-panel"
          aria-expanded={bookingOpen}
          className="umbral-dock-field umbral-dock-room"
          onClick={() => openBooking()}
          type="button"
        >
          <strong>{room.name}</strong>
          <small>Habitación</small>
        </button>
        <button
          aria-controls="umbral-booking-dock-panel"
          aria-expanded={bookingOpen}
          className="umbral-dock-field umbral-dock-guests"
          onClick={() => openBooking()}
          type="button"
        >
          <strong>{guests}</strong>
          <small>Pers.</small>
        </button>
        {bookingOpen ? (
          <UmbralWhatsappLink
            className="umbral-dock-primary"
            label="Seguir por WhatsApp"
            showPulse={false}
          />
        ) : (
          <button
            className="umbral-dock-primary"
            onClick={() => openBooking()}
            type="button"
          >
            <span>Consultar fechas</span>
            <span aria-hidden="true">→</span>
          </button>
        )}
      </div>

      <div
        aria-hidden={!bookingOpen}
        className="umbral-dock-expansion"
        id="umbral-booking-dock-panel"
        inert={bookingOpen ? undefined : true}
      >
        <div className="umbral-dock-panel">
          <div className="umbral-dock-calendar">
            <div className="umbral-dock-calendar-heading">
              <span>Elige un tramo · {content.booking.monthLabel}</span>
              <div>
                <span>{helpLabel}</span>
                <button onClick={closeBooking} type="button">
                  Cerrar
                </button>
              </div>
            </div>
            <UmbralBookingStepStatus />
            <UmbralDateGrid />
            <div className="umbral-dock-options">
              <UmbralRoomOptions />
              <UmbralGuestStepper />
            </div>
          </div>
          <div className="umbral-dock-summary">
            <UmbralBookingSummary />
            <div>
              <UmbralWhatsappLink
                className="umbral-booking-whatsapp"
                label="Seguir por WhatsApp"
              />
              <p>Enviamos la consulta al chat. No confirma la reserva.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
