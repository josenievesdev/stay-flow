import Image from "next/image";
import Link from "next/link";

import { Icon } from "@/components/casa-raiz/ui/icon";
import { PropertyStatus } from "@/components/casa-raiz/ui/status";
import { PropertyNumber, SectionLabel } from "@/components/casa-raiz/ui/typography";
import { casaRaizPublicContent } from "@/mocks/casa-raiz/content";
import { casaRaizProperties } from "@/mocks/casa-raiz/properties";
import type { Property } from "@/types/casa-raiz";

interface PropertyRegistryRowProps {
  readonly property: Property;
}

export function PropertyRegistryRow({ property }: PropertyRegistryRowProps) {
  const { registry } = casaRaizPublicContent;
  const action = property.active
    ? registry.activeAction
    : property.registryNumber === "002"
      ? registry.pendingAction
      : registry.studyAction;

  if (property.registryNumber === "004") {
    return (
      <li className="cr-registry-row cr-registry-row--future" data-classification="demo">
        <PropertyNumber number={property.registryNumber} size="medium" />
        <p>{registry.futureText}</p>
        <div className="cr-registry-row__mobile-identity">
          <strong>{property.publicName}</strong>
          <span>{property.location.label}</span>
        </div>
        <PropertyStatus className="cr-registry-row__mobile-status" status={property.status} />
      </li>
    );
  }

  return (
    <li
      className={`cr-registry-row ${property.active ? "cr-registry-row--active" : ""}`.trim()}
      data-classification={property.classification}
    >
      <PropertyNumber number={property.registryNumber} size="medium" />
      {property.registryImage ? (
        <div className="cr-registry-row__media">
          <Image
            alt={property.registryImage.alt}
            fill
            sizes={property.active ? "190px" : "120px"}
            src={property.registryImage.src}
            style={{ objectPosition: property.registryImage.objectPosition }}
          />
        </div>
      ) : null}
      <div className="cr-registry-row__identity">
        <strong>{property.publicName}</strong>
        <span className="cr-registry-row__meta-desktop">{property.registryMeta}</span>
        <span className="cr-registry-row__meta-mobile">{property.location.label}</span>
      </div>
      <PropertyStatus status={property.status} />
      {property.active ? (
        <Link aria-label={`${action}: ${property.publicName}`} href={`/casas/${property.slug}`}>
          <span>{action}</span>
          <Icon name="arrow-right" size={15} />
        </Link>
      ) : (
        <span aria-hidden="true" className="cr-registry-row__pending-action">
          {action}
          <Icon name="arrow-right" size={15} />
        </span>
      )}
    </li>
  );
}

export function PropertyRegistry() {
  const { registry } = casaRaizPublicContent;

  return (
    <section aria-labelledby="cr-registry-title" className="cr-registry" id="registro">
      <div className="cr-registry__header">
        <div>
          <SectionLabel index={registry.index}>{registry.label}</SectionLabel>
          <h2 id="cr-registry-title">{registry.title}</h2>
        </div>
        <p className="cr-registry__count">
          <strong>{registry.count}</strong>
          <span>{registry.countLabel}</span>
        </p>
      </div>
      <ol className="cr-registry__list">
        {casaRaizProperties.map((property) => (
          <PropertyRegistryRow key={property.id} property={property} />
        ))}
      </ol>
    </section>
  );
}
