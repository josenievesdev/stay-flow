import Image from "next/image";
import Link from "next/link";

import { buttonStyles } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/ui/section-heading";
import type { PropertyContent } from "@/types/public";

interface ExperienceSectionProps {
  readonly content: PropertyContent["experience"];
  readonly propertySlug: string;
}

export function ExperienceSection({ content, propertySlug }: ExperienceSectionProps) {
  return (
    <section className="overflow-hidden bg-primary text-surface" id="experiencia">
      <div className="content-shell grid lg:grid-cols-2">
        <div className="flex flex-col justify-center py-20 pr-0 sm:py-24 lg:py-28 lg:pr-16">
          <SectionHeading
            description={content.description}
            eyebrow={content.label}
            inverse
            title={content.title}
          />
          <blockquote className="mt-8 border-l border-sand/60 pl-5 font-display text-xl italic leading-8 text-sand sm:text-2xl">
            “{content.quote}”
          </blockquote>
          <ul className="mt-8 flex flex-wrap gap-2.5">
            {content.highlights.map((highlight) => (
              <li
                className="rounded-full border border-surface/20 px-4 py-2 text-xs font-semibold text-surface/80"
                key={highlight}
              >
                {highlight}
              </li>
            ))}
          </ul>
          <Link
            className={buttonStyles({
              className: "mt-9 self-start",
              variant: "inverse",
            })}
            href={`/reservar?sede=${propertySlug}`}
          >
            Consultar esta sede
            <Icon name="arrow-right" size={17} />
          </Link>
        </div>

        <div className="relative min-h-[28rem] lg:min-h-[42rem]">
          <Image
            alt={content.image.alt}
            className="object-cover lg:rounded-t-[10rem]"
            fill
            sizes="(max-width: 1023px) 100vw, 50vw"
            src={content.image.src}
          />
          <div className="absolute bottom-6 left-6 grid size-20 place-items-center rounded-full border border-surface/35 bg-foreground/35 text-center text-xs font-bold uppercase leading-4 tracking-[0.1em] text-surface backdrop-blur-md sm:size-24">
            Gente y lugar
          </div>
        </div>
      </div>
    </section>
  );
}
