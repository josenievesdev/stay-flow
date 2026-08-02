import Link from "next/link";

import { buttonStyles } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/ui/section-heading";
import type { PropertyContent } from "@/types/public";

interface LocationSectionProps {
  readonly content: PropertyContent["location"];
}

export function LocationSection({ content }: LocationSectionProps) {
  return (
    <section className="section-space" id="ubicacion">
      <div className="content-shell grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <SectionHeading
            description={content.description}
            eyebrow={content.label}
            title={content.title}
          />
          <div className="mt-7 flex items-start gap-3 rounded-2xl border border-border bg-surface p-4">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-accent/10 text-accent">
              <Icon name="location" size={19} />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-muted">
                Dirección provisional
              </p>
              <p className="mt-1 text-sm font-semibold">{content.address}</p>
            </div>
          </div>
          <dl className="mt-6 divide-y divide-border border-y border-border">
            {content.details.map((detail) => (
              <div className="grid grid-cols-[6rem_1fr] gap-4 py-4" key={detail.label}>
                <dt className="text-xs font-bold uppercase tracking-[0.14em] text-primary">
                  {detail.label}
                </dt>
                <dd className="text-sm text-muted">{detail.value}</dd>
              </div>
            ))}
          </dl>
          <Link
            className={buttonStyles({ className: "mt-7", variant: "secondary" })}
            href="/contacto"
          >
            Consultar ubicación
            <Icon name="arrow-right" size={17} />
          </Link>
        </div>

        <div className="relative lg:col-span-7">
          <div className="map-canvas relative aspect-[5/4] overflow-hidden rounded-[1.75rem] border border-border sm:aspect-[7/5]">
            <div aria-hidden="true" className="absolute -left-[8%] top-[28%] h-12 w-[116%] -rotate-6 border-y border-border bg-background/80" />
            <div aria-hidden="true" className="absolute left-[40%] top-[-10%] h-[120%] w-10 rotate-[18deg] border-x border-border bg-sand/25" />
            <div aria-hidden="true" className="absolute -bottom-[10%] left-[8%] h-10 w-[105%] rotate-[12deg] border-y border-border bg-surface/80" />
            <div className="absolute bottom-5 left-5 rounded-xl border border-border bg-surface/92 px-4 py-3 shadow-soft backdrop-blur-sm">
              <p className="text-xs font-bold text-primary">{content.mapLabel}</p>
              <p className="mt-1 text-xs text-muted">{content.mapNote}</p>
            </div>
          </div>
          <span className="absolute left-1/2 top-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-4 border-surface bg-accent text-surface shadow-soft">
            <Icon name="location" size={22} />
          </span>
        </div>
      </div>
    </section>
  );
}
