import Image from "next/image";

import { ButtonLink } from "@/components/casa-raiz/ui/button";
import { PropertyStatus } from "@/components/casa-raiz/ui/status";
import { PropertyNumber, SectionLabel } from "@/components/casa-raiz/ui/typography";
import { casaRaizPublicContent } from "@/mocks/casa-raiz/content";
import { foundingProperty } from "@/mocks/casa-raiz/properties";

export function CasaRaizFeaturedProperty() {
  const { property: content } = casaRaizPublicContent;
  const image = foundingProperty.images[0];

  return (
    <section aria-labelledby="cr-property-title" className="cr-featured-property" id="casa-001">
      <div className="cr-featured-property__media">
        <Image
          alt={image.alt}
          fill
          sizes="(max-width: 767px) 100vw, 58vw"
          src={image.src}
          style={{ objectPosition: image.objectPosition }}
        />
        <p className="cr-image-note">Imagen demo</p>
      </div>

      <div className="cr-featured-property__content">
        <SectionLabel>{content.label}</SectionLabel>
        <PropertyNumber number={foundingProperty.registryNumber} size="large" />
        <div className="cr-featured-property__title-row">
          <h2 id="cr-property-title">{content.title}</h2>
          <PropertyStatus status={foundingProperty.status} />
        </div>
        <p className="cr-featured-property__summary">{foundingProperty.summary}</p>
        <dl className="cr-fact-list">
          <div>
            <dt>Ubicación</dt>
            <dd>{foundingProperty.location.label}</dd>
          </div>
          <div>
            <dt>Inventario</dt>
            <dd>Por confirmar</dd>
          </div>
          <div>
            <dt>Clasificación</dt>
            <dd>Concepto activo · datos provisionales</dd>
          </div>
        </dl>
        <ButtonLink href={`/casas/${foundingProperty.slug}`} variant="secondary">
          {content.actionLabel}
        </ButtonLink>
      </div>
    </section>
  );
}
