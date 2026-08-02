import type { Metadata } from "next";

import { CompanyIdentityStrip } from "@/components/public/company-identity-strip";
import { CorporateHero } from "@/components/public/corporate-hero";
import { HomePropertyPreview } from "@/components/public/home-property-preview";
import { bookingContent } from "@/mocks/booking";
import { companyContent } from "@/mocks/company";
import { foundingProperty, propertyOptions } from "@/mocks/properties";

/*
THESIS: La estancia se presenta como un producto visual y reservable, no como una portada editorial.
OWN-WORLD: Fotografía inmersiva, crema cálido, verde profundo, arcilla de acción y capas translúcidas precisas.
STORY: Entender la colección, consultar una estancia y descubrir la primera sede sin contenido corporativo extenso.
FIRST VIEWPORT: Header flotante, promesa breve sobre la casa y disponibilidad compacta anclada al borde inferior.
FORM: Plataforma contemporánea de hospitalidad; la barra de estancia es la firma funcional de esta fase.
*/

export const metadata: Metadata = {
  title: "Una colección de hostales con identidad local",
  description:
    "Casa Raíz reúne hostales contemporáneos conectados con la identidad de cada destino.",
};

export default function CompanyHomePage() {
  return (
    <main id="main-content">
      <CorporateHero
        availabilityContent={bookingContent.panel}
        bookingLabel={companyContent.hero.primaryCtaLabel}
        content={companyContent.hero}
        properties={propertyOptions}
      />
      <CompanyIdentityStrip content={companyContent.identity} />
      <HomePropertyPreview
        content={companyContent.homeProperties}
        property={foundingProperty}
      />
    </main>
  );
}
