import type { Metadata } from "next";

import { PageHero } from "@/components/public/page-hero";
import { PropertyCollection } from "@/components/public/property-collection";
import { companyContent } from "@/mocks/company";
import { foundingProperty } from "@/mocks/properties";

export const metadata: Metadata = {
  title: "Sedes",
  description:
    "Conoce la sede fundadora de Casa Raíz y el crecimiento previsto de la colección.",
};

export default function PropertiesPage() {
  return (
    <main id="main-content">
      <PageHero
        description="Una colección preparada para crecer sin convertir sus propiedades en copias unas de otras."
        label="La colección"
        title="Cada sede responde a la casa y al destino que la rodea."
      />
      <PropertyCollection
        content={companyContent.collection}
        preloadImage
        property={foundingProperty}
      />
    </main>
  );
}
