import type {
  BookingDraft,
  BookingTextField,
} from "@/components/booking/booking-types";
import type { BookingContent, InquiryErrors } from "@/types/public";

interface BookingStepTwoProps {
  readonly content: BookingContent;
  readonly draft: BookingDraft;
  readonly errors: InquiryErrors;
  readonly idPrefix: string;
  readonly interactionsReady: boolean;
  readonly isPending: boolean;
  readonly onBack: () => void;
  readonly onConsentChange: (value: boolean) => void;
  readonly onTextChange: (field: BookingTextField, value: string) => void;
  readonly privacyHref: string;
}

interface ContactFieldProps {
  readonly autoComplete: string;
  readonly error?: string;
  readonly id: string;
  readonly inputMode?: "email" | "tel" | "text";
  readonly label: string;
  readonly name: "email" | "name" | "phone";
  readonly onChange: (value: string) => void;
  readonly placeholder: string;
  readonly required?: boolean;
  readonly type: "email" | "tel" | "text";
  readonly value: string;
}

function ContactField({
  autoComplete,
  error,
  id,
  inputMode,
  label,
  name,
  onChange,
  placeholder,
  required = false,
  type,
  value,
}: ContactFieldProps) {
  const errorId = error ? `${id}-error` : undefined;

  return (
    <div className="booking-field booking-contact-field">
      <label htmlFor={id}>{label}</label>
      <input
        aria-describedby={errorId}
        aria-invalid={error ? true : undefined}
        autoComplete={autoComplete}
        data-booking-field={name}
        id={id}
        inputMode={inputMode}
        name={name}
        onChange={(event) => onChange(event.currentTarget.value)}
        placeholder={placeholder}
        required={required}
        spellCheck={type === "email" ? false : undefined}
        type={type}
        value={value}
      />
      {error ? (
        <p className="booking-field-error" id={errorId}>
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function BookingStepTwo({
  content,
  draft,
  errors,
  idPrefix,
  interactionsReady,
  isPending,
  onBack,
  onConsentChange,
  onTextChange,
  privacyHref,
}: BookingStepTwoProps) {
  const consentErrorId = errors.acceptsPrivacy ? `${idPrefix}-privacy-error` : undefined;

  return (
    <>
      <div className="booking-step-scroll">
        <div className="booking-step-two-heading">
          <button onClick={onBack} type="button">
            ← Volver
          </button>
          <h3 data-booking-step-heading tabIndex={-1}>
            Datos de contacto
          </h3>
        </div>

        {Object.keys(errors).length > 0 ? (
          <p className="booking-error-summary" role="alert">
            {content.form.errorSummary}
          </p>
        ) : null}

        <div className="booking-step-two-grid">
          <ContactField
            autoComplete="name"
            error={errors.name}
            id={`${idPrefix}-name`}
            label={content.form.nameLabel}
            name="name"
            onChange={(value) => onTextChange("name", value)}
            placeholder="Ej. Andrea Pérez…"
            required
            type="text"
            value={draft.name}
          />
          <ContactField
            autoComplete="tel"
            error={errors.phone}
            id={`${idPrefix}-phone`}
            inputMode="tel"
            label={content.form.phoneLabel}
            name="phone"
            onChange={(value) => onTextChange("phone", value)}
            placeholder="Ej. +00 000 000 000…"
            required
            type="tel"
            value={draft.phone}
          />
          <ContactField
            autoComplete="email"
            error={errors.email}
            id={`${idPrefix}-email`}
            inputMode="email"
            label={content.form.emailLabel}
            name="email"
            onChange={(value) => onTextChange("email", value)}
            placeholder="Ej. nombre@correo.com…"
            type="email"
            value={draft.email}
          />

          <div className="booking-field booking-message-field">
            <label htmlFor={`${idPrefix}-message`}>{content.form.messageLabel}</label>
            <textarea
              aria-describedby={errors.message ? `${idPrefix}-message-error` : undefined}
              aria-invalid={errors.message ? true : undefined}
              data-booking-field="message"
              id={`${idPrefix}-message`}
              maxLength={1000}
              name="message"
              onChange={(event) => onTextChange("message", event.currentTarget.value)}
              placeholder="Cuéntanos si tienes alguna preferencia o pregunta…"
              value={draft.message}
            />
            {errors.message ? (
              <p className="booking-field-error" id={`${idPrefix}-message-error`}>
                {errors.message}
              </p>
            ) : null}
          </div>
        </div>

        <div className="booking-consent-field">
          <label>
            <input
              aria-describedby={consentErrorId}
              aria-invalid={errors.acceptsPrivacy ? true : undefined}
              checked={draft.acceptsPrivacy}
              data-booking-field="acceptsPrivacy"
              name="acceptsPrivacy"
              onChange={(event) => onConsentChange(event.currentTarget.checked)}
              required
              type="checkbox"
            />
            <span>
              {content.form.privacyLabel}
            </span>
          </label>
          <a href={privacyHref} rel="noreferrer" target="_blank">
            Leer política de privacidad
          </a>
          {errors.acceptsPrivacy ? (
            <p className="booking-field-error" id={consentErrorId}>
              {errors.acceptsPrivacy}
            </p>
          ) : null}
        </div>

        <p className="booking-disclaimer">{content.form.demoNotice}</p>
      </div>

      <div className="booking-step-actions">
        <button
          aria-busy={isPending || undefined}
          className="booking-whatsapp-button"
          disabled={!interactionsReady || isPending}
          type="submit"
        >
          {isPending ? content.form.loadingLabel : content.form.submitLabel}
        </button>
      </div>
    </>
  );
}
