import type { Metadata, Viewport } from "next";

import { CasaRaizCollectionIntro } from "@/components/casa-raiz/public/collection-intro";
import { CasaRaizDirectStay } from "@/components/casa-raiz/public/direct-stay";
import { CasaRaizFeaturedProperty } from "@/components/casa-raiz/public/featured-property";
import { CasaRaizFeaturedRooms } from "@/components/casa-raiz/public/featured-rooms";
import { CasaRaizHomeHero } from "@/components/casa-raiz/public/home-hero";
import { CasaRaizPropertyCapture } from "@/components/casa-raiz/public/property-capture";
import { CasaRaizPropertyRegistry } from "@/components/casa-raiz/public/property-registry";
import { CasaRaizPublicShell } from "@/components/casa-raiz/public/public-shell";

/*
THESIS: El número permanente demuestra la colección; la página evita presentar casas intercambiables.
OWN-WORLD: Campos hueso, tinta oscura, terracota contenida, reglas finas y controles rectangulares.
STORY: La persona entiende El registro, conoce la casa 001 y abre una solicitud directa sin confundirla con una reserva.
FIRST VIEWPORT: Relato a la izquierda, fotografía provisional a la derecha y 001 como identidad de la casa fundadora.
FORM: Composición editorial Pen con el registro como estructura compartida entre la vista pública y la consola.
*/

export const metadata: Metadata = {
  title: "El registro de Casa Raíz",
  description:
    "Una colección de casas que conserva un número permanente para cada propiedad.",
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#f2eee6",
};

export default function CompanyHomePage() {
  return (
    <CasaRaizPublicShell>
      <main id="main-content">
        <CasaRaizHomeHero />
        <CasaRaizCollectionIntro />
        <CasaRaizPropertyRegistry />
        <CasaRaizFeaturedProperty />
        <CasaRaizFeaturedRooms />
        <CasaRaizDirectStay />
        <CasaRaizPropertyCapture />
      </main>
    </CasaRaizPublicShell>
  );
}
