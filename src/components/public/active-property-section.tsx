import Image from "next/image";
import Link from "next/link";

import { Icon } from "@/components/ui/icon";
import type { ActivePropertySummary } from "@/types/public";

interface ActivePropertySectionProps {
  readonly property: ActivePropertySummary;
}

export function ActivePropertySection({ property }: ActivePropertySectionProps) {
  return (
    <section aria-labelledby="active-property-title" className="active-property" id="sedes">
      <div className="active-property-inner">
        <div className="active-property-heading">
          <div>
            <p className="active-property-status">{property.statusLabel}</p>
            <h2 id="active-property-title">{property.name}</h2>
            <p className="active-property-location">
              <Icon name="location" size={16} />
              <span>{property.locationLabel}</span>
            </p>
          </div>
          <div className="active-property-rate">
            <p>{property.tariffLabel}</p>
            <Link href="#habitaciones">Conocer la sede</Link>
          </div>
        </div>

        <p className="active-property-description">{property.description}</p>

        <div className="active-property-image">
          <Image
            alt={property.image.alt}
            fill
            sizes="(max-width: 1023px) calc(100vw - 2.5rem), 1px"
            src={property.image.src}
          />
        </div>

        <dl className="active-property-facts">
          <div>
            <dt>Ubicación</dt>
            <dd>{property.locationLabel}</dd>
          </div>
          <div>
            <dt>Tarifa</dt>
            <dd>{property.tariffLabel}</dd>
          </div>
        </dl>

        <Link className="active-property-mobile-link" href="#habitaciones">
          Conocer la sede
        </Link>
      </div>
    </section>
  );
}
