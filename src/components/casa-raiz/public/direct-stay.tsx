import Image from "next/image";

import { ButtonLink } from "@/components/casa-raiz/ui/button";
import { SectionLabel } from "@/components/casa-raiz/ui/typography";
import { availabilityNotice } from "@/mocks/casa-raiz/availability";
import { casaRaizPublicContent } from "@/mocks/casa-raiz/content";
import { casaRaizMedia } from "@/mocks/casa-raiz/media";

export function CasaRaizDirectStay() {
  const { directStay } = casaRaizPublicContent;
  const image = casaRaizMedia.directStay;

  return (
    <section aria-labelledby="cr-stay-title" className="cr-direct-stay">
      <div className="cr-direct-stay__media">
        <Image
          alt={image.alt}
          fill
          sizes="(max-width: 767px) 100vw, 50vw"
          src={image.src}
          style={{ objectPosition: image.objectPosition }}
        />
        <p className="cr-image-note">Fotografía demo</p>
      </div>
      <div className="cr-direct-stay__content">
        <SectionLabel>{directStay.label}</SectionLabel>
        <h2 id="cr-stay-title">{directStay.title}</h2>
        <p>{directStay.description}</p>
        <ButtonLink href="/solicitar-estancia" variant="primary">
          {directStay.actionLabel}
        </ButtonLink>
        <small>{availabilityNotice}</small>
      </div>
    </section>
  );
}
