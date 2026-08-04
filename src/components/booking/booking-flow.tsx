"use client";

import Link from "next/link";
import { useRef, useState, useTransition, type FormEvent } from "react";

import { BookingStepOne } from "@/components/booking/booking-step-one";
import { BookingStepTwo } from "@/components/booking/booking-step-two";
import {
  stepOneFields,
  stepTwoFields,
  type BookingDraft,
  type BookingTextField,
} from "@/components/booking/booking-types";
import { Icon } from "@/components/ui/icon";
import {
  displayDateToIso,
  formatDateInput,
  isoDateToDisplay,
} from "@/lib/dates/display-date";
import { getTodayIso } from "@/lib/dates/iso-date";
import { useHydrated } from "@/lib/react/use-hydrated";
import { validateAvailabilityQuery } from "@/lib/validation/availability-query";
import { validateInquiry } from "@/lib/validation/inquiry";
import { buildInquiryMessage, buildWhatsAppUrl } from "@/lib/whatsapp/build-whatsapp-url";
import type {
  BookingContent,
  BookingPanelDefaults,
  ContactContent,
  InquiryData,
  InquiryErrors,
  InquiryField,
  PropertyOption,
} from "@/types/public";

interface BookingFlowProps {
  readonly closeHref?: string;
  readonly content: BookingContent;
  readonly defaults?: BookingPanelDefaults;
  readonly idPrefix: string;
  readonly initialStep?: 1 | 2;
  readonly onClose?: () => void;
  readonly privacyHref: string;
  readonly properties: readonly PropertyOption[];
  readonly whatsapp: ContactContent["whatsapp"];
}

function normalizeDefaultDate(value = ""): string {
  const isoDisplay = isoDateToDisplay(value);
  if (isoDisplay) {
    return isoDisplay;
  }
  return displayDateToIso(value) ? formatDateInput(value) : "";
}

function createInitialDraft(
  defaults: BookingPanelDefaults,
  properties: readonly PropertyOption[],
  roomTypes: readonly PropertyOption[],
): BookingDraft {
  const guests = Number(defaults.guests);
  return {
    property: properties.some((property) => property.value === defaults.property)
      ? (defaults.property ?? "")
      : "",
    checkIn: normalizeDefaultDate(defaults.checkIn),
    checkOut: normalizeDefaultDate(defaults.checkOut),
    guests: Number.isInteger(guests) && guests > 0 ? guests : 1,
    roomType: roomTypes.some(
      (roomType) => roomType.value && roomType.value === defaults.roomType,
    )
      ? (defaults.roomType ?? "")
      : "",
    name: "",
    phone: "",
    email: "",
    message: "",
    acceptsPrivacy: false,
  };
}

function toInquiry(draft: BookingDraft): InquiryData {
  return {
    ...draft,
    property: draft.property.trim(),
    checkIn: displayDateToIso(draft.checkIn),
    checkOut: displayDateToIso(draft.checkOut),
    roomType: draft.roomType.trim(),
    name: draft.name.trim(),
    phone: draft.phone.trim(),
    email: draft.email.trim(),
    message: draft.message.trim(),
  };
}

function pickErrors(errors: InquiryErrors, fields: readonly InquiryField[]): InquiryErrors {
  return fields.reduce<InquiryErrors>((selected, field) => {
    if (errors[field]) {
      selected[field] = errors[field];
    }
    return selected;
  }, {});
}

export function BookingFlow({
  closeHref = "/",
  content,
  defaults = {},
  idPrefix,
  initialStep = 1,
  onClose,
  privacyHref,
  properties,
  whatsapp,
}: BookingFlowProps) {
  const [draft, setDraft] = useState<BookingDraft>(() =>
    createInitialDraft(defaults, properties, content.form.roomTypeOptions),
  );
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [step, setStep] = useState<1 | 2>(initialStep);
  const [statusMessage, setStatusMessage] = useState("");
  const [whatsappUrl, setWhatsAppUrl] = useState("");
  const [isPending, startTransition] = useTransition();
  const interactionsReady = useHydrated();
  const formRef = useRef<HTMLFormElement>(null);

  const focusField = (field: InquiryField) => {
    requestAnimationFrame(() => {
      const candidates = Array.from(
        formRef.current?.querySelectorAll<HTMLElement>(`[data-booking-field="${field}"]`) ?? [],
      );
      candidates.find((candidate) => candidate.offsetParent !== null)?.focus();
    });
  };

  const focusStepHeading = () => {
    requestAnimationFrame(() => {
      formRef.current?.querySelector<HTMLElement>("[data-booking-step-heading]")?.focus();
    });
  };

  const clearError = (field: InquiryField) => {
    setErrors((current) => {
      if (!current[field]) {
        return current;
      }
      const next = { ...current };
      delete next[field];
      return next;
    });
  };

  const updateText = (field: BookingTextField, value: string) => {
    setDraft((current) => ({ ...current, [field]: value }));
    setStatusMessage("");
    setWhatsAppUrl("");
    clearError(field);
    if (field === "checkIn") {
      clearError("checkOut");
    }
  };

  const updateGuests = (guests: number) => {
    setDraft((current) => ({ ...current, guests }));
    setStatusMessage("");
    setWhatsAppUrl("");
    clearError("guests");
  };

  const validateStepOne = (): InquiryErrors => {
    const inquiry = toInquiry(draft);
    const nextErrors: InquiryErrors = {};

    if (!inquiry.property) {
      nextErrors.property = "Selecciona una sede.";
    }
    if (!inquiry.roomType) {
      nextErrors.roomType = "Selecciona un tipo de habitación.";
    }

    const availability = validateAvailabilityQuery(
      {
        checkIn: inquiry.checkIn,
        checkOut: inquiry.checkOut,
        guests: inquiry.guests,
      },
      getTodayIso(),
    );
    if (!availability.valid) {
      Object.assign(nextErrors, availability.errors);
    }
    return nextErrors;
  };

  const handleStepOne = () => {
    const nextErrors = validateStepOne();
    if (Object.keys(nextErrors).length > 0) {
      setWhatsAppUrl("");
      setErrors(nextErrors);
      const firstField = stepOneFields.find((field) => nextErrors[field]);
      if (firstField) {
        focusField(firstField);
      }
      return;
    }

    setErrors({});
    setStatusMessage("");
    setStep(2);
    focusStepHeading();
  };

  const handleWhatsApp = () => {
    const inquiry = toInquiry(draft);
    const nextErrors = validateInquiry(inquiry);

    if (Object.keys(nextErrors).length > 0) {
      setWhatsAppUrl("");
      const stepOneErrors = pickErrors(nextErrors, stepOneFields);
      if (Object.keys(stepOneErrors).length > 0) {
        setStep(1);
        setErrors(stepOneErrors);
        const firstField = stepOneFields.find((field) => stepOneErrors[field]);
        if (firstField) {
          focusField(firstField);
        }
        return;
      }

      const stepTwoErrors = pickErrors(nextErrors, stepTwoFields);
      setErrors(stepTwoErrors);
      const firstField = stepTwoFields.find((field) => stepTwoErrors[field]);
      if (firstField) {
        focusField(firstField);
      }
      return;
    }

    const propertyLabel =
      properties.find((property) => property.value === inquiry.property)?.label ??
      inquiry.property;
    const roomTypeLabel =
      content.form.roomTypeOptions.find((room) => room.value === inquiry.roomType)?.label ??
      inquiry.roomType;
    const message = buildInquiryMessage({ inquiry, propertyLabel, roomTypeLabel });
    const result = buildWhatsAppUrl({
      phoneE164: whatsapp.phoneE164,
      isProvisional: whatsapp.isProvisional,
      message,
    });

    if (!result.ok) {
      setStatusMessage(
        result.reason === "provisional-production"
          ? whatsapp.productionWarning
          : "El número de WhatsApp no es válido. Usa otro canal de contacto.",
      );
      return;
    }

    setErrors({});
    setStatusMessage("");
    setWhatsAppUrl("");
    startTransition(() => {
      setWhatsAppUrl(result.url);
      window.open(result.url, "_blank", "noopener,noreferrer");
      setStatusMessage("La consulta está lista para continuar en WhatsApp.");
    });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (step === 1) {
      handleStepOne();
      return;
    }
    handleWhatsApp();
  };

  const handleBack = () => {
    setErrors({});
    setStatusMessage("");
    setWhatsAppUrl("");
    setStep(1);
    focusStepHeading();
  };

  return (
    <div className="booking-flow">
      <header className="booking-flow-header">
        <span aria-hidden="true" className="booking-sheet-handle" />
        <div className="booking-flow-title-row">
          <h2 id={`${idPrefix}-title`}>
            <span className="booking-title-mobile">Consultar</span>
            <span className="booking-title-desktop">Detalles de la consulta</span>
          </h2>
          {onClose ? (
            <button
              aria-label="Cerrar consulta"
              autoFocus
              className="booking-close"
              onClick={onClose}
              type="button"
            >
              <Icon name="close" size={25} />
            </button>
          ) : (
            <Link aria-label="Cerrar consulta" className="booking-close" href={closeHref}>
              <Icon name="close" size={25} />
            </Link>
          )}
        </div>
        <div className="booking-progress-row">
          <p>
            Paso {step} de 2<span className="booking-progress-detail">: {step === 1 ? "Información de estadía" : "Datos de contacto"}</span>
          </p>
          <div aria-label={`Paso ${step} de 2`} className="booking-progress" role="progressbar" aria-valuemax={2} aria-valuemin={1} aria-valuenow={step}>
            <span className="is-active" />
            <span className={step === 2 ? "is-active" : ""} />
          </div>
        </div>
      </header>

      <form className="booking-flow-form" noValidate onSubmit={handleSubmit} ref={formRef}>
        {step === 1 ? (
          <BookingStepOne
            content={content}
            draft={draft}
            errors={errors}
            idPrefix={idPrefix}
            interactionsReady={interactionsReady}
            onGuestsChange={updateGuests}
            onTextChange={updateText}
            properties={properties}
          />
        ) : (
          <BookingStepTwo
            content={content}
            draft={draft}
            errors={errors}
            idPrefix={idPrefix}
            interactionsReady={interactionsReady}
            isPending={isPending}
            onBack={handleBack}
            onConsentChange={(acceptsPrivacy) => {
              setDraft((current) => ({ ...current, acceptsPrivacy }));
              setStatusMessage("");
              setWhatsAppUrl("");
              clearError("acceptsPrivacy");
            }}
            onTextChange={updateText}
            privacyHref={privacyHref}
          />
        )}
      </form>

      <p aria-live="polite" className="booking-status" role="status">
        {statusMessage}
        {whatsappUrl ? (
          <a href={whatsappUrl} rel="noreferrer" target="_blank">
            Abrir WhatsApp
          </a>
        ) : null}
      </p>
    </div>
  );
}
