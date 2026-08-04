"use client";

import {
  useRef,
  useState,
  useTransition,
  type FormEvent,
} from "react";

import { BookingCTA } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  displayDateToIso,
  formatDateInput,
  isoDateToDisplay,
} from "@/lib/dates/display-date";
import { useHydrated } from "@/lib/react/use-hydrated";
import {
  parseInquiryFormData,
  validateInquiry,
} from "@/lib/validation/inquiry";
import {
  buildInquiryMessage,
  buildWhatsAppUrl,
} from "@/lib/whatsapp/build-whatsapp-url";
import type {
  BookingContent,
  ContactContent,
  InquiryData,
  InquiryErrors,
  InquiryField,
  PropertyOption,
} from "@/types/public";

interface InquiryDefaults {
  readonly checkIn?: string;
  readonly checkOut?: string;
  readonly guests?: string;
  readonly property?: string;
  readonly roomType?: string;
}

interface InquiryFormProps {
  readonly beforeWhatsApp?: (inquiry: InquiryData) => Promise<void>;
  readonly content: BookingContent["form"];
  readonly defaults?: InquiryDefaults;
  readonly idPrefix: string;
  readonly privacyHref: string;
  readonly properties: readonly PropertyOption[];
  readonly whatsapp: ContactContent["whatsapp"];
}

const fieldOrder: readonly InquiryField[] = [
  "property",
  "roomType",
  "checkIn",
  "checkOut",
  "guests",
  "name",
  "phone",
  "email",
  "message",
  "acceptsPrivacy",
];

export function InquiryForm({
  beforeWhatsApp,
  content,
  defaults = {},
  idPrefix,
  privacyHref,
  properties,
  whatsapp,
}: InquiryFormProps) {
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [statusMessage, setStatusMessage] = useState("");
  const [whatsappUrl, setWhatsAppUrl] = useState("");
  const [isPending, startTransition] = useTransition();
  const isHydrated = useHydrated();
  const formRef = useRef<HTMLFormElement>(null);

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

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    formData.set("checkIn", displayDateToIso(String(formData.get("checkIn") ?? "")));
    formData.set("checkOut", displayDateToIso(String(formData.get("checkOut") ?? "")));
    const inquiry = parseInquiryFormData(formData);
    const nextErrors = validateInquiry(inquiry);

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setStatusMessage("");

      const firstInvalidField = fieldOrder.find((field) => nextErrors[field]);
      if (firstInvalidField) {
        requestAnimationFrame(() => {
          formRef.current
            ?.querySelector<HTMLElement>(`[name="${firstInvalidField}"]`)
            ?.focus();
        });
      }
      return;
    }

    setErrors({});
    setStatusMessage("");
    setWhatsAppUrl("");

    const propertyLabel =
      properties.find((property) => property.value === inquiry.property)?.label ??
      inquiry.property;
    const roomTypeLabel =
      content.roomTypeOptions.find((room) => room.value === inquiry.roomType)?.label ??
      inquiry.roomType;
    const message = buildInquiryMessage({ inquiry, propertyLabel, roomTypeLabel });
    const whatsappResult = buildWhatsAppUrl({
      phoneE164: whatsapp.phoneE164,
      isProvisional: whatsapp.isProvisional,
      message,
    });

    if (!whatsappResult.ok) {
      setStatusMessage(
        whatsappResult.reason === "provisional-production"
          ? whatsapp.productionWarning
          : "El número de WhatsApp no es válido. Usa otro canal de contacto.",
      );
      return;
    }

    startTransition(async () => {
      try {
        if (beforeWhatsApp) {
          await beforeWhatsApp(inquiry);
        }

        setWhatsAppUrl(whatsappResult.url);
        window.open(whatsappResult.url, "_blank", "noopener,noreferrer");
        setStatusMessage("La consulta está lista para continuar en WhatsApp.");
      } catch {
        setStatusMessage(
          "No pudimos preparar la consulta. Revisa tu conexión e inténtalo de nuevo.",
        );
      }
    });
  };

  const propertyOptions = [{ value: "", label: "Selecciona una sede" }, ...properties];

  return (
    <form
      className="inquiry-form"
      method="post"
      noValidate
      onSubmit={handleSubmit}
      ref={formRef}
    >
      <div className="flex flex-col gap-3 border-b border-border pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-display text-3xl leading-tight sm:text-4xl">{content.title}</h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">{content.description}</p>
        </div>
        <p className="shrink-0 text-xs font-semibold text-muted">{content.requiredNote}</p>
      </div>

      {Object.keys(errors).length > 0 ? (
        <div
          className="mt-6 border border-danger bg-danger/7 px-4 py-3 text-sm font-semibold text-danger"
          role="alert"
        >
          {content.errorSummary}
        </div>
      ) : null}

      <div className="mt-7 grid gap-x-5 gap-y-6 sm:grid-cols-2">
        <Select
          autoComplete="off"
          defaultValue={defaults.property ?? ""}
          error={errors.property}
          id={`${idPrefix}-property`}
          label={content.propertyLabel}
          name="property"
          onChange={() => clearError("property")}
          options={propertyOptions}
          required
        />
        <Select
          autoComplete="off"
          defaultValue={defaults.roomType ?? ""}
          error={errors.roomType}
          id={`${idPrefix}-room-type`}
          label={content.roomTypeLabel}
          name="roomType"
          onChange={() => clearError("roomType")}
          options={content.roomTypeOptions}
          required
        />
        <Input
          autoComplete="off"
          defaultValue={isoDateToDisplay(defaults.checkIn ?? "")}
          error={errors.checkIn}
          id={`${idPrefix}-check-in`}
          inputMode="numeric"
          label={`${content.checkInLabel} (dd/mm/aaaa)`}
          maxLength={10}
          name="checkIn"
          onChange={(event) => {
            event.currentTarget.value = formatDateInput(event.currentTarget.value);
            clearError("checkIn");
            clearError("checkOut");
          }}
          pattern="[0-9]{2}/[0-9]{2}/[0-9]{4}"
          placeholder="dd/mm/aaaa"
          required
          type="text"
        />
        <Input
          autoComplete="off"
          defaultValue={isoDateToDisplay(defaults.checkOut ?? "")}
          error={errors.checkOut}
          id={`${idPrefix}-check-out`}
          inputMode="numeric"
          label={`${content.checkOutLabel} (dd/mm/aaaa)`}
          maxLength={10}
          name="checkOut"
          onChange={(event) => {
            event.currentTarget.value = formatDateInput(event.currentTarget.value);
            clearError("checkOut");
          }}
          pattern="[0-9]{2}/[0-9]{2}/[0-9]{4}"
          placeholder="dd/mm/aaaa"
          required
          type="text"
        />
        <Select
          autoComplete="off"
          defaultValue={defaults.guests ?? ""}
          error={errors.guests}
          id={`${idPrefix}-guests`}
          label={content.guestsLabel}
          name="guests"
          onChange={() => clearError("guests")}
          options={content.guestOptions}
          required
        />
        <Input
          autoComplete="name"
          error={errors.name}
          id={`${idPrefix}-name`}
          label={content.nameLabel}
          name="name"
          onChange={() => clearError("name")}
          placeholder="Ej. Andrea Pérez…"
          required
          type="text"
        />
        <Input
          autoComplete="tel"
          error={errors.phone}
          id={`${idPrefix}-phone`}
          inputMode="tel"
          label={content.phoneLabel}
          name="phone"
          onChange={() => clearError("phone")}
          placeholder="Ej. +00 000 000 000…"
          required
          type="tel"
        />
        <Input
          autoComplete="email"
          error={errors.email}
          id={`${idPrefix}-email`}
          inputMode="email"
          label={content.emailLabel}
          name="email"
          onChange={() => clearError("email")}
          placeholder="Ej. nombre@correo.com…"
          spellCheck={false}
          type="email"
        />
        <div className="sm:col-span-2">
          <Textarea
            error={errors.message}
            id={`${idPrefix}-message`}
            label={content.messageLabel}
            maxLength={1000}
            name="message"
            onChange={() => clearError("message")}
            placeholder="Cuéntanos si tienes alguna preferencia o pregunta…"
          />
        </div>
      </div>

      <div className="mt-6">
        <label className="flex min-h-12 cursor-pointer items-start gap-3 text-sm leading-6">
          <input
            aria-describedby={errors.acceptsPrivacy ? `${idPrefix}-privacy-error` : undefined}
            aria-invalid={errors.acceptsPrivacy ? true : undefined}
            className="mt-1 size-5 shrink-0 accent-primary"
            name="acceptsPrivacy"
            onChange={() => clearError("acceptsPrivacy")}
            required
            type="checkbox"
          />
          <span>
            {content.privacyLabel}
          </span>
        </label>
        <a
          className="ml-8 inline-flex min-h-11 items-center font-bold text-primary underline underline-offset-4"
          href={privacyHref}
          rel="noreferrer"
          target="_blank"
        >
          Leer aviso
        </a>
        {errors.acceptsPrivacy ? (
          <p className="mt-1.5 text-xs font-semibold text-danger" id={`${idPrefix}-privacy-error`}>
            {errors.acceptsPrivacy}
          </p>
        ) : null}
      </div>

      <div className="mt-7 grid gap-4 border-t border-border pt-6 sm:grid-cols-[1fr_auto] sm:items-center">
        <p className="text-xs leading-5 text-muted">{content.demoNotice}</p>
        <BookingCTA
          disabled={!isHydrated}
          loading={isPending}
          loadingLabel={content.loadingLabel}
          type="submit"
        >
          {content.submitLabel}
        </BookingCTA>
      </div>

      <noscript>
        <p className="mt-5 border border-danger px-4 py-3 text-sm font-semibold text-danger">
          Activa JavaScript para preparar la consulta. No se enviaron ni guardaron datos.
        </p>
      </noscript>

      <p aria-live="polite" className="mt-4 text-sm font-semibold text-primary-strong" role="status">
        {statusMessage}
        {whatsappUrl ? (
          <a
            className="ml-1 underline underline-offset-4"
            href={whatsappUrl}
            rel="noreferrer"
            target="_blank"
          >
            Abrir WhatsApp
          </a>
        ) : null}
      </p>
    </form>
  );
}
