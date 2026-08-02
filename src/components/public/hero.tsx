import Image from "next/image";

import { BookingPanelTrigger } from "@/components/booking/booking-panel-trigger";
import { TextLink } from "@/components/ui/button";
import type { PropertyContent } from "@/types/public";

interface PropertyHeroProps {
  readonly bookingLabel: string;
  readonly photographyNotice: string;
  readonly property: PropertyContent;
}

export function PropertyHero({
  bookingLabel,
  photographyNotice,
  property,
}: PropertyHeroProps) {
  return (
    <section
      aria-labelledby="property-hero-title"
      className="relative isolate flex min-h-[92svh] overflow-hidden bg-primary-strong text-surface"
    >
      <Image
        alt={property.hero.image.alt}
        className="image-grade object-cover object-center"
        fill
        preload
        sizes="100vw"
        src={property.hero.image.src}
      />
      <div className="property-hero-overlay absolute inset-0" />

      <div className="content-shell relative flex w-full flex-col justify-end pb-10 pt-36 sm:pb-14 sm:pt-44 lg:pb-16">
        <TextLink className="mb-auto self-start" href="/sedes" inverse>
          {property.hero.backLabel}
        </TextLink>
        <div className="mt-12 max-w-[58rem] sm:mt-20">
          <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-[0.1em] text-sand">
            <span>{property.hero.kicker}</span>
            <span aria-hidden="true">·</span>
            <span>{property.locationLabel}</span>
          </div>
          <h1
            className="mt-4 max-w-[13ch] font-display text-[clamp(2.35rem,6.8vw,5.8rem)] leading-[0.95] tracking-[-0.035em] text-balance sm:mt-5"
            id="property-hero-title"
          >
            {property.hero.title}
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-6 text-surface/88 sm:mt-6 sm:text-base sm:leading-7">
            {property.hero.description}
          </p>
          <BookingPanelTrigger
            className="mt-6 sm:mt-8"
            label={bookingLabel}
            property={property.slug}
          />
        </div>
        <p className="mt-7 max-w-xl border-t border-surface/25 pt-4 text-xs leading-5 text-surface/78 sm:mt-9">
          {photographyNotice}
        </p>
      </div>
    </section>
  );
}
