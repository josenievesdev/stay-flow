import { BookingDateField } from "@/components/booking/booking-date-field";
import type {
  BookingDraft,
  BookingTextField,
} from "@/components/booking/booking-types";
import type { BookingContent, InquiryErrors, PropertyOption } from "@/types/public";

interface BookingStepOneProps {
  readonly content: BookingContent;
  readonly draft: BookingDraft;
  readonly errors: InquiryErrors;
  readonly idPrefix: string;
  readonly interactionsReady: boolean;
  readonly onGuestsChange: (value: number) => void;
  readonly onTextChange: (field: BookingTextField, value: string) => void;
  readonly properties: readonly PropertyOption[];
}

export function BookingStepOne({
  content,
  draft,
  errors,
  idPrefix,
  interactionsReady,
  onGuestsChange,
  onTextChange,
  properties,
}: BookingStepOneProps) {
  const roomOptions = content.form.roomTypeOptions.filter((option) => option.value);
  const propertyErrorId = errors.property ? `${idPrefix}-property-error` : undefined;
  const guestsErrorId = errors.guests ? `${idPrefix}-guests-error` : undefined;
  const roomErrorId = errors.roomType ? `${idPrefix}-room-error` : undefined;

  return (
    <>
      <div className="booking-step-scroll">
        <h3 className="sr-only" data-booking-step-heading tabIndex={-1}>
          Información de estadía
        </h3>
        {Object.keys(errors).length > 0 ? (
          <p className="booking-error-summary" role="alert">
            {content.form.errorSummary}
          </p>
        ) : null}

        <div className="booking-step-one-grid">
          <div className="booking-field booking-property-field">
            <label htmlFor={`${idPrefix}-property`}>{content.panel.propertyLabel}</label>
            <div className="booking-select-control">
              <select
                aria-describedby={propertyErrorId}
                aria-invalid={errors.property ? true : undefined}
                autoComplete="off"
                data-booking-field="property"
                id={`${idPrefix}-property`}
                name="property"
                onChange={(event) => onTextChange("property", event.currentTarget.value)}
                required
                value={draft.property}
              >
                <option value="">Selecciona una sede</option>
                {properties.map((property) => (
                  <option key={property.value} value={property.value}>
                    {property.label}
                  </option>
                ))}
              </select>
            </div>
            {errors.property ? (
              <p className="booking-field-error" id={propertyErrorId}>
                {errors.property}
              </p>
            ) : null}
          </div>

          <BookingDateField
            error={errors.checkIn}
            id={`${idPrefix}-check-in`}
            label={`${content.panel.checkInLabel} (dd/mm/aaaa)`}
            name="checkIn"
            onChange={(value) => onTextChange("checkIn", value)}
            value={draft.checkIn}
          />
          <BookingDateField
            error={errors.checkOut}
            id={`${idPrefix}-check-out`}
            label={`${content.panel.checkOutLabel} (dd/mm/aaaa)`}
            name="checkOut"
            onChange={(value) => onTextChange("checkOut", value)}
            value={draft.checkOut}
          />

          <div className="booking-field booking-guests-field">
            <label
              className="booking-guests-desktop-heading"
              htmlFor={`${idPrefix}-guests`}
            >
              {content.panel.guestsLabel}
            </label>
            <span
              className="booking-guests-mobile-heading"
              id={`${idPrefix}-guests-label`}
            >
              {content.panel.guestsLabel}
            </span>
            <label className="booking-guests-desktop" htmlFor={`${idPrefix}-guests`}>
              <span className="sr-only">{content.panel.guestsLabel}</span>
              <input
                aria-describedby={guestsErrorId}
                aria-invalid={errors.guests ? true : undefined}
                data-booking-field="guests"
                id={`${idPrefix}-guests`}
                inputMode="numeric"
                min={1}
                name="guests"
                onChange={(event) => onGuestsChange(Number(event.currentTarget.value))}
                required
                type="number"
                value={draft.guests}
              />
            </label>
            <div
              aria-describedby={guestsErrorId}
              aria-labelledby={`${idPrefix}-guests-label`}
              className="booking-guests-mobile"
              data-booking-field="guests"
              role="group"
              tabIndex={-1}
            >
              <output>{draft.guests === 1 ? "1 Persona" : `${draft.guests} Personas`}</output>
              <div>
                <button
                  aria-label="Reducir huéspedes"
                  disabled={draft.guests <= 1}
                  onClick={() => onGuestsChange(Math.max(1, draft.guests - 1))}
                  type="button"
                >
                  −
                </button>
                <button
                  aria-label="Aumentar huéspedes"
                  onClick={() => onGuestsChange(draft.guests + 1)}
                  type="button"
                >
                  +
                </button>
              </div>
            </div>
            {errors.guests ? (
              <p className="booking-field-error" id={guestsErrorId}>
                {errors.guests}
              </p>
            ) : null}
          </div>

          <div className="booking-field booking-room-field">
            <label className="booking-room-desktop-label" htmlFor={`${idPrefix}-room-type`}>
              {content.form.roomTypeLabel}
            </label>
            <select
              aria-describedby={roomErrorId}
              aria-invalid={errors.roomType ? true : undefined}
              className="booking-room-desktop"
              data-booking-field="roomType"
              id={`${idPrefix}-room-type`}
              name="roomType"
              onChange={(event) => onTextChange("roomType", event.currentTarget.value)}
              required
              value={draft.roomType}
            >
              {content.form.roomTypeOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>

            <fieldset
              aria-describedby={roomErrorId}
              className="booking-room-mobile"
            >
              <legend>{content.form.roomTypeLabel}</legend>
              <div className="booking-room-options">
                {roomOptions.map((option) => (
                  <label key={option.value}>
                    <input
                      checked={draft.roomType === option.value}
                      data-booking-field="roomType"
                      name="roomTypeMobile"
                      onChange={() => onTextChange("roomType", option.value)}
                      type="radio"
                      value={option.value}
                    />
                    <span aria-hidden="true" className="booking-radio-mark" />
                    <span>
                      <strong>{option.label}</strong>
                      <small>Características por confirmar</small>
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
            {errors.roomType ? (
              <p className="booking-field-error" id={roomErrorId}>
                {errors.roomType}
              </p>
            ) : null}
          </div>
        </div>
      </div>

      <div className="booking-step-actions">
        <button
          className="booking-continue-button"
          disabled={!interactionsReady}
          type="submit"
        >
          {content.panel.continueLabel}
        </button>
      </div>
    </>
  );
}
