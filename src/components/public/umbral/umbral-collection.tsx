import Image from "next/image";
import Link from "next/link";

import type { UmbralHomeContent } from "@/types/public";

interface UmbralCollectionProps {
  readonly content: UmbralHomeContent["collection"];
}

export function UmbralCollection({ content }: UmbralCollectionProps) {
  return (
    <section className="umbral-collection" id="coleccion">
      <div className="umbral-content-width">
        <div className="umbral-collection-heading">
          <div>
            <p data-umbral-reveal="up">{content.label}</p>
            <h2 data-umbral-reveal="up" data-reveal-delay="100">
              {content.title}
            </h2>
          </div>
          <p data-umbral-reveal="up" data-reveal-delay="180">
            {content.description}
          </p>
        </div>

        <div className="umbral-collection-grid">
          <article className="umbral-collection-active" data-umbral-reveal="up">
            <div className="umbral-collection-image">
              <Image
                alt={content.active.image.alt}
                blurDataURL={content.active.image.blurDataURL}
                fill
                placeholder="blur"
                sizes="(min-width: 900px) 30vw, 100vw"
                src={content.active.image.src}
                style={{ objectPosition: content.active.image.objectPosition }}
              />
            </div>
            <div className="umbral-collection-card-copy">
              <div>
                <span>{content.active.sequence}</span>
                <strong>{content.active.status}</strong>
              </div>
              <h3>{content.active.name}</h3>
              <p>{content.active.location}</p>
              <Link href={content.active.href}>
                <span>Conocer la sede</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </article>

          {content.future.map((property, index) => (
            <article
              className="umbral-collection-future"
              data-reveal-delay={(index + 1) * 100}
              data-umbral-reveal="up"
              key={property.sequence}
            >
              <div aria-hidden="true" className="umbral-collection-placeholder" />
              <div className="umbral-collection-card-copy">
                <div>
                  <span>{property.sequence}</span>
                  <strong>{property.status}</strong>
                </div>
                <h3>{property.name}</h3>
                <p>{property.location}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
