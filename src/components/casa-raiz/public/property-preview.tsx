import Image from "next/image";
import Link from "next/link";

import { ButtonLink } from "@/components/casa-raiz/ui/button";
import { Icon } from "@/components/casa-raiz/ui/icon";
import { SectionLabel } from "@/components/casa-raiz/ui/typography";
import { RoomCard } from "@/components/casa-raiz/public/room-card";
import { casaRaizPublicContent } from "@/mocks/casa-raiz/content";
import { foundingProperty } from "@/mocks/casa-raiz/properties";
import { casaRaizRooms } from "@/mocks/casa-raiz/rooms";

export function PropertyPreview() {
  const { property: content } = casaRaizPublicContent;
  const [patio, kitchen, terrace] = foundingProperty.images;

  return (
    <section aria-labelledby="cr-property-title" className="cr-property-preview" id="casa-001">
      <div className="cr-property-preview__header">
        <div>
          <SectionLabel index={content.index}>{content.label}</SectionLabel>
          <h2 id="cr-property-title">{foundingProperty.publicName}</h2>
          <p>{content.subtitle}</p>
        </div>
        <div>
          <p>{foundingProperty.summary}</p>
          <ButtonLink href={`/casas/${foundingProperty.slug}`} icon="arrow-right" variant="primary">
            {content.actionLabel}
          </ButtonLink>
        </div>
      </div>

      <div className="cr-property-preview__gallery" data-classification="demo">
        <div className="cr-property-preview__gallery-main">
          <Image
            alt={patio.alt}
            fill
            sizes="(max-width: 719px) 100vw, 62vw"
            src={patio.src}
            style={{ objectPosition: patio.objectPosition }}
          />
        </div>
        <div className="cr-property-preview__gallery-stack">
          {[kitchen, terrace].map((image) => (
            <div key={image.id}>
              <Image
                alt={image.alt}
                fill
                sizes="(max-width: 719px) 50vw, 30vw"
                src={image.src}
                style={{ objectPosition: image.objectPosition }}
              />
            </div>
          ))}
        </div>
      </div>

      <dl className="cr-property-preview__facts" data-classification="demo">
        {foundingProperty.facts.map((fact) => (
          <div key={fact.label}>
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>

      <div className="cr-property-preview__rooms-heading" id="habitaciones">
        <h2>{content.roomsTitle}</h2>
        <Link href={`/casas/${foundingProperty.slug}#habitaciones`}>
          {content.roomsAction}
          <Icon name="arrow-right" size={14} />
        </Link>
      </div>
      <ul aria-label="Habitaciones destacadas" className="cr-room-grid">
        {casaRaizRooms.map((room) => (
          <li key={room.id}>
            <RoomCard room={room} />
          </li>
        ))}
      </ul>
    </section>
  );
}
