import Image from "next/image";

import { TextLink } from "@/components/ui/button";
import type { CompanyContent, PropertyContent } from "@/types/public";

interface FounderChapterProps {
  readonly content: CompanyContent["founder"];
  readonly property: PropertyContent;
}

export function FounderChapter({ content, property }: FounderChapterProps) {
  return (
    <section className="overflow-hidden bg-primary-strong text-surface">
      <div className="content-shell grid lg:grid-cols-12">
        <div className="flex flex-col justify-center py-20 lg:col-span-5 lg:py-32 lg:pr-14">
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-sand">
            {content.chapterLabel}
          </p>
          <h2 className="mt-5 font-display text-[clamp(2.5rem,5vw,4.75rem)] leading-[0.98] tracking-[-0.03em] text-balance">
            {content.title}
          </h2>
          <div className="mt-7 space-y-4 text-base leading-7 text-surface/74">
            {content.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <TextLink
            className="mt-8 self-start"
            href={`/sedes/${property.slug}`}
            inverse
          >
            {content.linkLabel}
          </TextLink>
        </div>

        <div className="relative min-h-[32rem] lg:col-span-7 lg:min-h-[48rem]">
          <Image
            alt={property.introduction.image.alt}
            className="image-grade object-cover"
            fill
            sizes="(max-width: 1023px) 100vw, 58vw"
            src={property.introduction.image.src}
          />
          <dl className="absolute inset-x-4 bottom-4 grid grid-cols-3 bg-surface text-foreground sm:inset-x-8 sm:bottom-8">
            {content.facts.map((fact) => (
              <div className="border-r border-border p-3 last:border-r-0 sm:p-5" key={fact.label}>
                <dt className="text-xs font-bold text-muted">{fact.label}</dt>
                <dd className="mt-2 break-words font-display text-base text-primary sm:text-xl">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
