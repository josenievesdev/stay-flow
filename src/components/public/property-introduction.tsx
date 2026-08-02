import Image from "next/image";

import { SectionHeading } from "@/components/ui/section-heading";
import type { PropertyContent } from "@/types/public";

interface PropertyIntroductionProps {
  readonly content: PropertyContent["introduction"];
}

export function PropertyIntroduction({ content }: PropertyIntroductionProps) {
  return (
    <section className="section-space overflow-hidden" id="la-casa">
      <div className="content-shell grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="relative lg:col-span-7">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] sm:aspect-[7/5] lg:aspect-[6/7]">
            <Image
              alt={content.image.alt}
              className="object-cover"
              fill
              sizes="(max-width: 1023px) 100vw, 58vw"
              src={content.image.src}
            />
          </div>
          <div className="absolute -bottom-6 right-4 max-w-[15rem] rounded-2xl border border-border bg-surface p-4 shadow-soft sm:right-8 sm:p-5">
            <p className="font-display text-lg leading-snug text-primary">
              {content.imageCaption}
            </p>
          </div>
        </div>

        <div className="pt-5 lg:col-span-5 lg:pl-10 lg:pt-0">
          <SectionHeading
            description={content.description}
            eyebrow={content.label}
            title={content.title}
          />
          <div className="mt-7 space-y-4 text-sm leading-7 text-muted sm:text-base">
            {content.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <dl className="mt-9 grid grid-cols-3 border-y border-border py-5">
            {content.facts.map((stat) => (
              <div className="border-r border-border px-3 first:pl-0 last:border-r-0 last:pr-0" key={stat.label}>
                <dt className="text-xs font-bold uppercase tracking-[0.12em] text-muted">
                  {stat.label}
                </dt>
                <dd className="mt-2 font-display text-2xl font-semibold text-primary">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
