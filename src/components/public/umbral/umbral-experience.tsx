import Image from "next/image";

import type { UmbralHomeContent } from "@/types/public";

interface UmbralExperienceProps {
  readonly content: UmbralHomeContent["experience"];
}

export function UmbralExperience({ content }: UmbralExperienceProps) {
  return (
    <section className="umbral-experience">
      <div data-umbral-parallax="0.14">
        <Image
          alt={content.image.alt}
          blurDataURL={content.image.blurDataURL}
          fill
          placeholder="blur"
          sizes="100vw"
          src={content.image.src}
          style={{ objectPosition: content.image.objectPosition }}
        />
      </div>
      <span aria-hidden="true" className="umbral-experience-scrim" />
      <div className="umbral-experience-copy">
        <h2 data-umbral-reveal="up">{content.statement}</h2>
        <span data-umbral-reveal="up" data-reveal-delay="140">
          Fotografía provisional · experiencia del lugar
        </span>
      </div>
    </section>
  );
}
