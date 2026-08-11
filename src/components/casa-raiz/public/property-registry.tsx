import Link from "next/link";

import { PropertyStatus } from "@/components/casa-raiz/ui/status";
import { PropertyNumber, SectionLabel } from "@/components/casa-raiz/ui/typography";
import { Icon } from "@/components/ui/icon";
import { casaRaizPublicContent } from "@/mocks/casa-raiz/content";
import { casaRaizProperties } from "@/mocks/casa-raiz/properties";

export function CasaRaizPropertyRegistry() {
  const { registry } = casaRaizPublicContent;

  return (
    <section aria-labelledby="cr-registry-title" className="cr-registry" id="registro">
      <div className="cr-section-shell">
        <div className="cr-section-heading cr-registry__heading">
          <SectionLabel>{registry.label}</SectionLabel>
          <div>
            <h2 id="cr-registry-title">{registry.title}</h2>
            <p>{registry.description}</p>
          </div>
        </div>

        <ol className="cr-registry-list">
          {casaRaizProperties.map((property) => (
            <li className={property.active ? "is-active" : undefined} key={property.id}>
              <PropertyNumber number={property.registryNumber} size="medium" />
              <div className="cr-registry-list__identity">
                <strong>{property.publicName}</strong>
                <span>{property.location.label}</span>
              </div>
              <PropertyStatus status={property.status} />
              <p className="cr-registry-list__summary">{property.summary}</p>
              {property.active ? (
                <Link aria-label={`Conocer ${property.publicName}`} href="#casa-001">
                  <span>Conocer</span>
                  <Icon name="arrow-down" size={17} />
                </Link>
              ) : (
                <span className="cr-demo-label">Demo</span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
