import Image from "next/image";
import Link from "next/link";

import { AvailabilityBar } from "@/components/public/availability-bar";
import { BookingPanelTrigger } from "@/components/booking/booking-panel-trigger";
import type { HomeContent, PropertyOption } from "@/types/public";

interface HomeHeroProps {
  readonly content: HomeContent["hero"];
  readonly properties: readonly PropertyOption[];
}

export function HomeHero({ content, properties }: HomeHeroProps) {
  return (
    <section aria-labelledby="home-hero-title" className="home-hero">
      <Image
        alt={content.image.alt}
        className="home-hero-media"
        fill
        fetchPriority="high"
        loading="eager"
        sizes="100vw"
        src={content.image.src}
      />
      <div aria-hidden="true" className="home-hero-scrim" />

      <div className="home-hero-inner">
        <div className="home-hero-copy">
          <p className="home-eyebrow">{content.kicker}</p>
          <h1 id="home-hero-title">{content.title}</h1>
          <p className="home-hero-description">{content.description}</p>
          <div className="home-hero-actions">
            <BookingPanelTrigger
              className="home-hero-primary"
              fullWidth
              label={content.primaryCtaLabel}
            />
            <Link className="home-hero-secondary" href="#sedes">
              {content.secondaryCtaLabel}
            </Link>
          </div>
        </div>

        <div className="home-availability-wrap">
          <AvailabilityBar properties={properties} />
        </div>
      </div>
    </section>
  );
}
