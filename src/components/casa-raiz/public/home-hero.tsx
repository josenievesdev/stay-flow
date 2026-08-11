import Image from "next/image";

import { ButtonLink } from "@/components/casa-raiz/ui/button";
import { PropertyNumber, SectionLabel } from "@/components/casa-raiz/ui/typography";
import { Icon } from "@/components/ui/icon";
import { casaRaizPublicContent } from "@/mocks/casa-raiz/content";
import { casaRaizMedia } from "@/mocks/casa-raiz/media";
import { foundingProperty } from "@/mocks/casa-raiz/properties";

export function CasaRaizHomeHero() {
  const { hero, primaryAction } = casaRaizPublicContent;
  const image = casaRaizMedia.collectionHero;

  return (
    <section aria-labelledby="cr-home-title" className="cr-home-hero">
      <div className="cr-home-hero__inner">
        <div className="cr-home-hero__copy">
          <SectionLabel>{hero.label}</SectionLabel>
          <h1 id="cr-home-title">{hero.title}</h1>
          <p className="cr-home-hero__description">{hero.description}</p>
          <div className="cr-home-hero__actions">
            <ButtonLink href="#registro" variant="primary">
              {hero.actionLabel}
            </ButtonLink>
            <ButtonLink href={primaryAction.href} variant="secondary">
              {primaryAction.label}
            </ButtonLink>
          </div>
          <a className="cr-home-hero__scroll" href="#concepto">
            <Icon name="arrow-down" size={18} />
            <span>Leer la colección</span>
          </a>
        </div>

        <div className="cr-home-hero__visual">
          <div className="cr-home-hero__image">
            <Image
              alt={image.alt}
              fill
              priority
              sizes="(max-width: 767px) 100vw, (max-width: 1199px) 52vw, 46vw"
              src={image.src}
              style={{ objectPosition: image.objectPosition }}
            />
          </div>
          <PropertyNumber number={foundingProperty.registryNumber} size="large" />
          <p className="cr-image-note">Fotografía demo · pendiente de confirmar</p>
        </div>
      </div>
    </section>
  );
}
