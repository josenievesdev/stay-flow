import Image from "next/image";

import { BookingPanelTrigger } from "@/components/booking/booking-panel-trigger";
import { TextLink, buttonStyles } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import type { BookingContent, CompanyContent, PropertyOption } from "@/types/public";

const guestOptions = [
  { value: "1", label: "1 huésped" },
  { value: "2", label: "2 huéspedes" },
  { value: "3", label: "3 huéspedes" },
  { value: "4", label: "4 huéspedes" },
  { value: "5", label: "5+ huéspedes" },
] as const;

interface CorporateHeroProps {
  readonly availabilityContent: BookingContent["panel"];
  readonly bookingLabel: string;
  readonly content: CompanyContent["hero"];
  readonly properties: readonly PropertyOption[];
}

export function CorporateHero({
  availabilityContent,
  bookingLabel,
  content,
  properties,
}: CorporateHeroProps) {
  return (
    <section
      aria-labelledby="corporate-hero-title"
      className="corporate-hero relative isolate flex overflow-hidden bg-primary-strong text-surface"
    >
      <Image
        alt={content.image.alt}
        className="home-hero-image image-grade object-cover object-center"
        fill
        preload
        sizes="100vw"
        src={content.image.src}
      />
      <div className="corporate-hero-overlay absolute inset-0" />

      <div className="corporate-hero-content content-shell relative flex w-full flex-col justify-end pb-5 pt-28 sm:pb-8 sm:pt-36 lg:pb-7 lg:pt-32">
        <div className="max-w-[62rem]">
          <h1
            className="max-w-[20ch] font-display text-[clamp(2.5rem,5.2vw,4.5rem)] font-medium leading-[0.98] tracking-[-0.03em] text-balance"
            id="corporate-hero-title"
          >
            {content.title}
          </h1>
          <p className="mt-4 max-w-[43rem] text-sm leading-5 tracking-[-0.015em] text-surface/88 sm:mt-5 sm:text-base sm:leading-7 sm:tracking-normal lg:text-lg">
            {content.description}
          </p>
          <div className="mt-5 flex items-center gap-5 sm:mt-7">
            <div className="hidden lg:block">
              <BookingPanelTrigger label={bookingLabel} />
            </div>
            <TextLink inverse href="#sedes">
              {content.exploreLabel}
            </TextLink>
          </div>
        </div>

        <div className="mt-6 sm:mt-9 lg:mt-10">
          <form
            action="/reservar"
            aria-label="Consultar disponibilidad"
            className="hidden grid-cols-[1.15fr_1fr_1fr_0.9fr_auto] items-stretch overflow-hidden rounded-surface bg-surface/95 p-2 text-foreground shadow-floating backdrop-blur-xl lg:grid"
            method="get"
          >
            <label className="flex min-w-0 flex-col justify-center px-5 py-2">
              <span className="text-xs font-bold uppercase tracking-[0.1em] text-muted">
                {availabilityContent.propertyLabel}
              </span>
              <select
                autoComplete="off"
                className="mt-1 min-h-7 min-w-0 appearance-none bg-transparent pr-4 text-sm font-bold text-foreground"
                defaultValue=""
                name="sede"
                required
              >
                <option disabled value="">
                  Selecciona una sede
                </option>
                {properties.map((property) => (
                  <option key={property.value} value={property.value}>
                    {property.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex min-w-0 flex-col justify-center border-l border-border px-5 py-2">
              <span className="text-xs font-bold uppercase tracking-[0.1em] text-muted">
                {availabilityContent.checkInLabel}
              </span>
              <input
                autoComplete="off"
                className="mt-1 min-h-7 min-w-0 bg-transparent text-sm font-bold text-foreground"
                name="entrada"
                required
                type="date"
              />
            </label>

            <label className="flex min-w-0 flex-col justify-center border-l border-border px-5 py-2">
              <span className="text-xs font-bold uppercase tracking-[0.1em] text-muted">
                {availabilityContent.checkOutLabel}
              </span>
              <input
                autoComplete="off"
                className="mt-1 min-h-7 min-w-0 bg-transparent text-sm font-bold text-foreground"
                name="salida"
                required
                type="date"
              />
            </label>

            <label className="flex min-w-0 flex-col justify-center border-l border-border px-5 py-2">
              <span className="text-xs font-bold uppercase tracking-[0.1em] text-muted">
                {availabilityContent.guestsLabel}
              </span>
              <select
                autoComplete="off"
                className="mt-1 min-h-7 min-w-0 appearance-none bg-transparent pr-4 text-sm font-bold text-foreground"
                defaultValue="2"
                name="huespedes"
                required
              >
                {guestOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>

            <button
              className={buttonStyles({
                className: "min-w-36 self-stretch",
                size: "large",
                variant: "booking",
              })}
              type="submit"
            >
              Consultar
              <Icon name="arrow-right" size={17} />
            </button>
          </form>

          <div className="flex items-center justify-between gap-3 rounded-surface bg-surface/14 p-2 pl-4 shadow-floating backdrop-blur-md lg:hidden">
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-[0.1em] text-sand">
                Tu estancia
              </p>
              <p className="mt-0.5 truncate text-xs text-surface/78">
                Fechas y huéspedes
              </p>
            </div>
            <BookingPanelTrigger
              className="shrink-0 px-3.5 min-[360px]:px-5"
              label={bookingLabel}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
