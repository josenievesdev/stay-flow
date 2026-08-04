import Image from "next/image";
import Link from "next/link";

import { buttonStyles } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { formatCurrency } from "@/lib/currency/format-currency";
import type { CompanyContent, PropertyContent } from "@/types/public";

interface HomePropertyPreviewProps {
  readonly content: CompanyContent["homeProperties"];
  readonly property: PropertyContent;
}

export function HomePropertyPreview({ content, property }: HomePropertyPreviewProps) {
  const confirmedPrices = property.rooms.flatMap((room) =>
    room.priceFrom === null ? [] : [room.priceFrom],
  );
  const startingPrice = confirmedPrices.length > 0 ? Math.min(...confirmedPrices) : null;
  const price =
    startingPrice === null ? null : formatCurrency(startingPrice, property.pricing);

  return (
    <section className="bg-surface pb-20 pt-16 sm:pb-24 sm:pt-20 lg:pb-28 lg:pt-24" id="sedes">
      <div className="content-shell">
        <h2 className="max-w-[16ch] font-display text-[clamp(2.25rem,4.5vw,3.5rem)] font-medium leading-[1] tracking-[-0.03em] text-balance">
          {content.title}
        </h2>

        <article className="group relative mt-9 min-h-[35rem] overflow-hidden rounded-image bg-primary-strong shadow-soft sm:mt-12 sm:min-h-[38rem] lg:min-h-[34rem]">
          <Image
            alt={property.cardImage.alt}
            className="image-grade object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
            fill
            sizes="(max-width: 639px) calc(100vw - 2.5rem), (max-width: 1023px) calc(100vw - 4rem), min(84rem, calc(100vw - 6rem))"
            src={property.cardImage.src}
          />
          <div className="property-preview-overlay absolute inset-0" />

          <div className="absolute left-4 top-4 rounded-full bg-surface/94 px-3 py-2 text-xs font-bold text-primary-strong shadow-soft backdrop-blur-md sm:left-7 sm:top-7">
            {content.statusLabel}
          </div>

          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8 lg:flex lg:items-end lg:justify-between lg:gap-10 lg:p-10">
            <div className="max-w-2xl text-surface">
              <h3 className="font-display text-[clamp(2.25rem,4.5vw,3.5rem)] font-medium leading-none tracking-[-0.03em] text-balance">
                {property.name}
              </h3>
              <p className="mt-3 flex max-w-xl items-start gap-2 text-sm leading-6 text-surface/84 sm:text-base">
                <Icon className="mt-1 shrink-0" name="location" size={16} />
                <span>{property.locationLabel}</span>
              </p>
            </div>

            <div className="mt-6 rounded-surface bg-surface/94 p-4 text-foreground shadow-floating backdrop-blur-xl sm:flex sm:items-center sm:justify-between sm:gap-6 lg:mt-0 lg:block lg:w-72 lg:p-5">
              <div>
                {price ? (
                  <>
                    <p className="text-xs font-bold uppercase tracking-[0.1em] text-muted">
                      {property.pricing.fromLabel}
                    </p>
                    <p className="mt-1 font-display text-3xl font-semibold text-primary-strong">
                      {price}
                      <span className="ml-1 font-sans text-xs font-bold text-muted">
                        {property.pricing.perNightLabel}
                      </span>
                    </p>
                  </>
                ) : null}
                <p className="mt-1 text-xs leading-4 text-muted">
                  {content.provisionalLabel}
                </p>
              </div>
              <Link
                className={buttonStyles({
                  className: "mt-4 w-full sm:mt-0 sm:w-auto lg:mt-5 lg:w-full",
                  variant: "primary",
                })}
                href={`/sedes/${property.slug}`}
              >
                {content.exploreLabel}
                <Icon name="arrow-right" size={16} />
              </Link>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
