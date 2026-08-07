import Image from "next/image";

import { UmbralBookingDock } from "@/components/public/umbral/umbral-booking-dock";
import type { UmbralHomeContent } from "@/types/public";

interface UmbralHeroProps {
  readonly content: UmbralHomeContent["hero"];
}

export function UmbralHero({ content }: UmbralHeroProps) {
  return (
    <section className="umbral-hero">
      <div
        className="umbral-hero-media"
        data-umbral-parallax="0.18"
      >
        <Image
          alt={content.image.alt}
          blurDataURL={content.image.blurDataURL}
          fill
          placeholder="blur"
          preload
          sizes="100vw"
          src={content.image.src}
          style={{ objectPosition: content.image.objectPosition }}
        />
      </div>
      <div aria-hidden="true" className="umbral-hero-scrim" />
      <div aria-hidden="true" className="umbral-hero-glow" />
      <span className="umbral-photo-note">
        Fotografía provisional
        <br />
        interior de la sede · luz natural
      </span>

      <div className="umbral-hero-editorial">
        <div className="umbral-hero-title-block">
          <p className="umbral-hero-status">
            <span aria-hidden="true" />
            {content.status}
          </p>
          <h1>
            {content.titleLines.map((line) => (
              <span className="umbral-title-line" key={line}>
                <span>{line}</span>
              </span>
            ))}
          </h1>
        </div>
        <p className="umbral-hero-description">{content.description}</p>
      </div>

      <UmbralBookingDock />
    </section>
  );
}
