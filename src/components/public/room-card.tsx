import Image from "next/image";
import Link from "next/link";

import { Icon } from "@/components/ui/icon";
import { formatCurrency } from "@/lib/currency/format-currency";
import type { PropertyContent, RoomContent } from "@/types/public";

interface RoomCardProps {
  readonly index: number;
  readonly pricing: PropertyContent["pricing"];
  readonly propertySlug: string;
  readonly room: RoomContent;
}

export function RoomCard({ index, pricing, propertySlug, room }: RoomCardProps) {
  const price =
    room.priceFrom === null
      ? null
      : formatCurrency(room.priceFrom, {
          currency: pricing.currency,
          locale: pricing.locale,
        });

  return (
    <article className="group flex h-full flex-col bg-surface">
      <div className="relative aspect-[4/3] overflow-hidden rounded-image">
        <Image
          alt={room.image.alt}
          className="object-cover transition duration-700 group-hover:scale-[1.035]"
          fill
          sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 33vw"
          src={room.image.src}
        />
        <span className="absolute left-4 top-4 rounded-full border border-surface/40 bg-foreground/30 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-surface backdrop-blur-md">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <div className="flex flex-1 flex-col px-1 pb-2 pt-5">
        <p className="text-xs font-bold uppercase tracking-[0.1em] text-accent">
          {room.category}
        </p>
        <h3 className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em]">
          {room.name}
        </h3>
        <p className="mt-3 text-sm leading-6 text-muted">{room.description}</p>

        <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 border-y border-border py-4 text-xs font-semibold text-muted">
          <span className="inline-flex items-center gap-1.5">
            <Icon name="guests" size={16} />
            {room.capacity}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Icon name="bed" size={16} />
            {room.bedType}
          </span>
        </div>

        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Características">
          {room.features.map((feature) => (
            <li className="rounded-full bg-background px-3 py-1.5 text-xs font-semibold text-muted" key={feature}>
              {feature}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex items-end justify-between gap-4 pt-6">
          <div>
            {price ? (
              <>
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-muted">
                  {pricing.fromLabel}
                </p>
                <p className="mt-1 font-display text-2xl font-semibold text-primary">
                  {price}
                  <span className="ml-1 font-sans text-xs font-medium text-muted">
                    {pricing.perNightLabel}
                  </span>
                </p>
              </>
            ) : (
              <p className="text-sm font-semibold text-primary">{pricing.provisionalLabel}</p>
            )}
          </div>
          <Link
            aria-label={`Consultar ${room.name}`}
            className="grid size-12 shrink-0 place-items-center rounded-full border border-border text-primary transition-[background-color,border-color,color] hover:border-primary hover:bg-primary hover:text-surface"
            href={`/reservar?sede=${propertySlug}&habitacion=${room.id}`}
          >
            <Icon name="arrow-right" size={18} />
          </Link>
        </div>
      </div>
    </article>
  );
}
