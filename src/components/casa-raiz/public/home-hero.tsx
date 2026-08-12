import { getImageProps } from "next/image";

import { Icon } from "@/components/casa-raiz/ui/icon";
import { PropertyNumber } from "@/components/casa-raiz/ui/typography";
import { propertyStatusLabels } from "@/components/casa-raiz/ui/status";
import { casaRaizPublicContent } from "@/mocks/casa-raiz/content";
import { casaRaizMedia } from "@/mocks/casa-raiz/media";
import { casaRaizProperties } from "@/mocks/casa-raiz/properties";

export function HomeHero() {
  const { hero } = casaRaizPublicContent;
  const desktopImage = casaRaizMedia.collectionHeroDesktop;
  const mobileImage = casaRaizMedia.collectionHeroMobile;
  const common = { alt: desktopImage.alt, sizes: "100vw" };
  const {
    props: { srcSet: desktopSrcSet },
  } = getImageProps({
    ...common,
    height: desktopImage.height,
    quality: 88,
    src: desktopImage.src,
    width: desktopImage.width,
  });
  const {
    props: { srcSet: mobileSrcSet, ...mobileImageProps },
  } = getImageProps({
    ...common,
    alt: mobileImage.alt,
    height: mobileImage.height,
    quality: 88,
    src: mobileImage.src,
    width: mobileImage.width,
  });

  return (
    <section aria-labelledby="cr-home-title" className="cr-home-hero">
      <picture>
        <source media="(min-width: 640px)" srcSet={desktopSrcSet} />
        <source media="(max-width: 639px)" srcSet={mobileSrcSet} />
        <img
          {...mobileImageProps}
          alt={mobileImage.alt}
          className="cr-home-hero__image"
          fetchPriority="high"
        />
      </picture>
      <div aria-hidden="true" className="cr-home-hero__scrim" />

      <div className="cr-home-hero__content">
        <div className="cr-home-hero__title-block">
          <p className="cr-home-hero__eyebrow">
            <i aria-hidden="true" />
            {hero.eyebrow}
          </p>
          <h1 id="cr-home-title">{hero.title}</h1>
          <p className="cr-home-hero__description">{hero.description}</p>
        </div>

        <div className="cr-home-hero__footer">
          <a className="cr-home-hero__scroll" href="#concepto">
            <Icon name="arrow-down" size={14} />
            <span>{hero.scrollLabel}</span>
          </a>
          <ol aria-label="Índice rápido del registro" className="cr-home-hero__index">
            {casaRaizProperties.slice(0, 3).map((property) => (
              <li key={property.id}>
                <PropertyNumber number={property.registryNumber} size="small" />
                <span>
                  <i aria-hidden="true" />
                  {propertyStatusLabels[property.status]}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
