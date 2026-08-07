"use client";

import { useUmbralHome } from "@/components/public/umbral/umbral-home-shell";

interface UmbralDateGridProps {
  readonly mobile?: boolean;
}

export function UmbralDateGrid({ mobile = false }: UmbralDateGridProps) {
  const {
    arrivalDay,
    bookingStep,
    content,
    departureDay,
    selectDate,
  } = useUmbralHome();
  const days = mobile ? content.booking.days.slice(0, 14) : content.booking.days;

  return (
    <div
      aria-label={`Elegir fechas de ${content.booking.monthLabel}`}
      className="umbral-date-grid"
      data-mobile={mobile ? "true" : "false"}
      role="group"
    >
      {days.map((day) => {
        const isEndpoint = day === arrivalDay || day === departureDay;
        const isInRange =
          arrivalDay !== null &&
          departureDay !== null &&
          day > arrivalDay &&
          day < departureDay;
        const action = bookingStep === "departure" ? "salida" : "llegada";

        return (
          <button
            aria-label={`Elegir ${day} de septiembre como ${action}`}
            aria-pressed={isEndpoint}
            data-range={isInRange ? "true" : "false"}
            data-selected={isEndpoint ? "true" : "false"}
            key={day}
            onClick={() => selectDate(day)}
            type="button"
          >
            {day}
          </button>
        );
      })}
    </div>
  );
}

interface UmbralRoomOptionsProps {
  readonly stacked?: boolean;
}

export function UmbralRoomOptions({ stacked = false }: UmbralRoomOptionsProps) {
  const { content, selectRoom, selectedRoom } = useUmbralHome();

  return (
    <div
      aria-label="Tipo de habitación"
      className="umbral-booking-room-options"
      data-stacked={stacked ? "true" : "false"}
      role="group"
    >
      {content.rooms.map((room) => (
        <button
          aria-pressed={selectedRoom === room.id}
          data-selected={selectedRoom === room.id ? "true" : "false"}
          key={room.id}
          onClick={() => selectRoom(room.id)}
          type="button"
        >
          <span>{room.name}</span>
          {stacked ? <small>{room.tariffLabel}</small> : null}
        </button>
      ))}
    </div>
  );
}

export function UmbralGuestStepper() {
  const { content, guests, stepGuests } = useUmbralHome();
  const atMinimum = guests === content.booking.minimumGuests;
  const atMaximum = guests === content.booking.maximumGuests;

  return (
    <div className="umbral-guest-stepper">
      <span>Huéspedes</span>
      <div>
        <button
          aria-label="Reducir huéspedes"
          disabled={atMinimum}
          onClick={() => stepGuests(-1)}
          type="button"
        >
          −
        </button>
        <output aria-live="polite" aria-label={`${guests} huéspedes`}>
          {guests}
        </output>
        <button
          aria-label="Aumentar huéspedes"
          disabled={atMaximum}
          onClick={() => stepGuests(1)}
          type="button"
        >
          +
        </button>
      </div>
    </div>
  );
}

export function UmbralBookingSummary() {
  const { content, dateRangeLabel, selectedRoom } = useUmbralHome();
  const room = content.rooms.find((entry) => entry.id === selectedRoom) ?? content.rooms[0];

  return (
    <dl className="umbral-booking-summary">
      <div>
        <dt>Sede</dt>
        <dd>{content.booking.propertyLabel}</dd>
      </div>
      <div>
        <dt>Fechas</dt>
        <dd>{dateRangeLabel}</dd>
      </div>
      <div>
        <dt>Habitación</dt>
        <dd>{room.name}</dd>
      </div>
      <div>
        <dt>Tarifa</dt>
        <dd>{content.booking.tariffLabel}</dd>
      </div>
    </dl>
  );
}

export function UmbralBookingStepStatus() {
  const { bookingStep } = useUmbralHome();
  const labels = {
    arrival: "Paso 1 de 2: elige la llegada",
    departure: "Paso 2 de 2: elige la salida",
    complete: "Fechas elegidas",
  } satisfies Record<typeof bookingStep, string>;

  return (
    <span aria-live="polite" className="umbral-visually-hidden" data-booking-step={bookingStep}>
      {labels[bookingStep]}
    </span>
  );
}
