import type { Metadata } from "next";

import { ActivePropertySection } from "@/components/public/active-property-section";
import { CollectionStrip } from "@/components/public/collection-strip";
import { FeaturedRooms } from "@/components/public/featured-rooms";
import { FinalBookingCTA } from "@/components/public/final-booking-cta";
import { HomeHero } from "@/components/public/home-hero";
import { LocalExperienceSection } from "@/components/public/local-experience-section";
import { localExperienceContent } from "@/mocks/experience";
import { homeContent } from "@/mocks/home";
import { activePropertySummary, propertyOptions } from "@/mocks/properties";
import { featuredRooms } from "@/mocks/rooms";

/*
THESIS: La colección comienza en una casa habitada y convierte interés en una consulta directa, sin simular inventario.
OWN-WORLD: Warm Modernism de Stitch v4: fotografía social, marfil cálido, bosque, terracota y capas translúcidas funcionales.
STORY: Comprender la colección, conocer la sede activa, comparar tres tipologías y consultar fechas por WhatsApp.
FIRST VIEWPORT: Header flotante, escena común a sangre, promesa breve y barra de disponibilidad anclada al borde inferior.
FORM: Composición aprobada de Stitch v4; la barra de estancia y el flujo dividido son su firma funcional.
*/

export const metadata: Metadata = {
  title: "Una colección de hostales con identidad local",
  description:
    "Casa Raíz reúne hostales contemporáneos conectados con la identidad de cada destino.",
};

export default function CompanyHomePage() {
  return (
    <main className="public-home" id="main-content">
      <HomeHero content={homeContent.hero} properties={propertyOptions} />
      <CollectionStrip content={homeContent.collection} />
      <ActivePropertySection property={activePropertySummary} />
      <FeaturedRooms propertySlug={activePropertySummary.slug} rooms={featuredRooms} />
      <LocalExperienceSection content={localExperienceContent} />
      <FinalBookingCTA content={homeContent.finalBooking} />
    </main>
  );
}
