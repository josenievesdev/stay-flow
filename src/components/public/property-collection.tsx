import Image from "next/image";
import Link from "next/link";

import { TextLink, buttonStyles } from "@/components/ui/button";
import { formatCurrency } from "@/lib/currency/format-currency";
import type { CompanyContent, PropertyContent } from "@/types/public";

interface PropertyCollectionProps {
  readonly content: CompanyContent["collection"];
  readonly preloadImage?: boolean;
  readonly property: PropertyContent;
}

export function PropertyCollection({
  content,
  preloadImage = false,
  property,
}: PropertyCollectionProps) {
  const confirmedPrices = property.rooms.flatMap((room) =>
    room.priceFrom === null ? [] : [room.priceFrom],
  );
  const startingPrice = confirmedPrices.length > 0 ? Math.min(...confirmedPrices) : null;
  const price =
    startingPrice === null ? null : formatCurrency(startingPrice, property.pricing);

  return (
    <section className="public-section bg-surface" id="coleccion">
      <div className="content-shell">
        <div className="grid gap-6 border-b border-border pb-10 lg:grid-cols-[0.7fr_1.3fr] lg:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-accent">
              {content.label}
            </p>
            <h2 className="mt-4 max-w-[14ch] font-display text-[clamp(2.5rem,5vw,4.75rem)] leading-[1] tracking-[-0.03em] text-balance">
              {content.title}
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-7 text-muted lg:justify-self-end lg:pb-1">
            {content.introduction}
          </p>
        </div>

        <article className="mt-10 grid overflow-hidden bg-background lg:grid-cols-12">
          <div className="reveal-image relative min-h-[22rem] lg:col-span-7 lg:min-h-[42rem]">
            <Image
              alt={property.cardImage.alt}
              className="image-grade object-cover"
              fill
              preload={preloadImage}
              sizes="(max-width: 1023px) 100vw, 58vw"
              src={property.cardImage.src}
            />
            <span className="absolute left-4 top-4 bg-surface px-3 py-2 text-xs font-bold text-primary-strong sm:left-6 sm:top-6">
              {content.activeLabel}
            </span>
          </div>

          <div className="flex flex-col justify-between p-6 sm:p-9 lg:col-span-5 lg:p-12">
            <div>
              <div className="flex items-baseline justify-between gap-4 border-b border-border pb-5">
                <p className="font-display text-5xl text-accent">{property.sequence}</p>
                <p className="text-right text-xs font-bold uppercase tracking-[0.1em] text-muted">
                  {property.locationLabel}
                </p>
              </div>
              <h3 className="mt-8 font-display text-[clamp(2.2rem,4vw,4rem)] leading-none tracking-[-0.03em]">
                {property.name}
              </h3>
              <p className="mt-3 text-sm font-bold text-primary">{property.signature}</p>
              <p className="mt-6 max-w-md text-base leading-7 text-muted">{property.summary}</p>
            </div>

            <div className="mt-12">
              {price ? (
                <div className="flex items-end justify-between gap-4 border-y border-border py-5">
                  <p className="text-xs font-bold uppercase tracking-[0.1em] text-muted">
                    {property.pricing.fromLabel}
                  </p>
                  <p className="font-display text-3xl text-primary">
                    {price}
                    <span className="ml-1 font-sans text-xs text-muted">
                      {property.pricing.perNightLabel}
                    </span>
                  </p>
                </div>
              ) : null}
              <p className="text-sm font-semibold text-primary">
                {property.pricing.provisionalLabel}
              </p>
              <div className="mt-7 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                <Link
                  className={buttonStyles({ variant: "primary" })}
                  href={`/sedes/${property.slug}`}
                >
                  {content.propertyLinkLabel}
                </Link>
                <TextLink href={`/reservar?sede=${property.slug}`}>
                  {content.bookingLinkLabel}
                </TextLink>
              </div>
            </div>
          </div>
        </article>

        <article className="mt-6 grid min-h-80 bg-sand/38 p-6 sm:p-10 lg:grid-cols-12 lg:p-12">
          <div className="lg:col-span-3">
            <p className="font-display text-6xl text-accent">{content.upcoming.sequence}</p>
            <p className="mt-3 text-xs font-bold uppercase tracking-[0.12em] text-primary-strong">
              {content.upcoming.status}
            </p>
          </div>
          <div className="mt-12 lg:col-span-7 lg:col-start-6 lg:mt-0">
            <h3 className="max-w-[18ch] font-display text-[clamp(2rem,4vw,3.6rem)] leading-[1.03] tracking-[-0.025em]">
              {content.upcoming.title}
            </h3>
            <p className="mt-5 max-w-xl text-base leading-7 text-muted">
              {content.upcoming.description}
            </p>
            <p className="mt-8 border-t border-primary/20 pt-4 text-xs font-semibold text-primary-strong">
              {content.upcoming.note}
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
