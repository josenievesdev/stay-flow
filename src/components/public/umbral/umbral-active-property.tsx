import Image from "next/image";
import Link from "next/link";

import type { UmbralHomeContent } from "@/types/public";

interface UmbralActivePropertyProps {
  readonly content: UmbralHomeContent["property"];
}

export function UmbralActiveProperty({ content }: UmbralActivePropertyProps) {
  return (
    <section className="umbral-property" id="sede">
      <div className="umbral-content-width umbral-property-layout">
        <div className="umbral-property-copy">
          <p className="umbral-property-label" data-umbral-reveal="up">
            <span>{content.label}</span>
            <strong>{content.status}</strong>
          </p>
          <h2 data-umbral-reveal="up" data-reveal-delay="100">
            {content.name}
          </h2>
          <p
            className="umbral-property-description"
            data-umbral-reveal="up"
            data-reveal-delay="180"
          >
            {content.description}
          </p>
          <dl data-umbral-reveal="up" data-reveal-delay="260">
            {content.facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
          <div
            className="umbral-property-actions"
            data-umbral-reveal="up"
            data-reveal-delay="340"
          >
            <Link className="umbral-button umbral-button-light" href={content.href}>
              Conocer la sede
            </Link>
            <Link className="umbral-button umbral-button-outline" href="/#habitaciones">
              Ver habitaciones
            </Link>
          </div>
        </div>

        <div className="umbral-property-mosaic">
          {content.images.map((image, index) => (
            <div
              className="umbral-photo-reveal"
              data-reveal-delay={index === 0 ? 0 : index === 1 ? 140 : 260}
              data-umbral-reveal="photo"
              key={image.src}
            >
              <Image
                alt={image.alt}
                blurDataURL={image.blurDataURL}
                fill
                placeholder="blur"
                sizes={
                  index === 0
                    ? "(min-width: 900px) 43vw, 100vw"
                    : "(min-width: 900px) 22vw, 50vw"
                }
                src={image.src}
                style={{ objectPosition: image.objectPosition }}
              />
              <span>{index === 0 ? "Zona común" : index === 1 ? "Detalle" : "Habitación"}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
