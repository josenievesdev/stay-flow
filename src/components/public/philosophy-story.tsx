import Image from "next/image";

import type { CompanyContent } from "@/types/public";

interface PhilosophyStoryProps {
  readonly content: CompanyContent["philosophy"];
}

export function PhilosophyStory({ content }: PhilosophyStoryProps) {
  return (
    <section className="public-section" id="filosofia">
      <div className="content-shell">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-accent">
            {content.label}
          </p>
          <h2 className="mt-5 font-display text-[clamp(2.6rem,5.5vw,5rem)] leading-[0.98] tracking-[-0.03em] text-balance">
            {content.title}
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-7 text-muted">
            {content.introduction}
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="lg:sticky lg:top-8">
              <div className="reveal-image relative aspect-[4/5] overflow-hidden rounded-image sm:aspect-[6/5] lg:aspect-[5/6]">
                <Image
                  alt={content.image.alt}
                  className="image-grade object-cover"
                  fill
                  sizes="(max-width: 1023px) 100vw, 58vw"
                  src={content.image.src}
                />
              </div>
            </div>
          </div>

          <ol className="divide-y divide-border border-y border-border lg:col-span-5">
            {content.principles.map((principle, index) => (
              <li className="py-9 sm:py-11 lg:min-h-52" key={principle.id}>
                <div className="flex gap-5">
                  <span className="mt-1 font-display text-2xl text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-2xl leading-tight sm:text-3xl">
                      {principle.title}
                    </h3>
                    <p className="mt-4 text-base leading-7 text-muted">
                      {principle.description}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
