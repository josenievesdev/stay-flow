import Image from "next/image";

import type { CompanyContent } from "@/types/public";

interface ManifestoSectionProps {
  readonly content: CompanyContent["manifesto"];
}

export function ManifestoSection({ content }: ManifestoSectionProps) {
  return (
    <section className="public-section overflow-hidden" id="manifesto">
      <div className="content-shell grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-8">
        <div className="lg:col-span-8">
          <h2 className="max-w-[18ch] font-display text-[clamp(2.4rem,5.4vw,5rem)] font-medium leading-[1.01] tracking-[-0.03em] text-balance">
            {content.lead}
          </h2>
          <div className="mt-10 grid gap-6 border-t border-border pt-6 sm:grid-cols-[8rem_1fr] lg:max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-accent">Lo que hacemos</p>
            <p className="text-base leading-7 text-muted">{content.supporting}</p>
          </div>
        </div>

        <figure className="reveal-image lg:col-span-4 lg:translate-y-16">
          <div className="relative aspect-[4/5] overflow-hidden rounded-image">
            <Image
              alt={content.image.alt}
              className="image-grade object-cover"
              fill
              sizes="(max-width: 1023px) 100vw, 33vw"
              src={content.image.src}
            />
          </div>
          <figcaption className="mt-3 max-w-xs text-xs leading-5 text-muted">
            {content.imageCaption}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
