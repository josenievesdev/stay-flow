import type { Metadata } from "next";

import { CollectionManifesto } from "@/components/casa-raiz/public/collection-manifesto";
import { DirectBookingCTA } from "@/components/casa-raiz/public/direct-booking-cta";
import { HomeHero } from "@/components/casa-raiz/public/home-hero";
import { PropertyPreview } from "@/components/casa-raiz/public/property-preview";
import { PropertyRegistry } from "@/components/casa-raiz/public/property-registry";
import { PublicShell } from "@/components/casa-raiz/public/public-shell";

/*
THESIS: El número permanente demuestra la colección; la página evita presentar casas intercambiables.
OWN-WORLD: Hueso, tinta, terracota, musgo, Fraunces, Inter y reglas de un píxel derivados de Pen.
STORY: La persona entiende El Registro, descubre 001 y abre una solicitud directa sin confundirla con una reserva.
FIRST VIEWPORT: Fotografía completa, titular a media altura y un índice 001–003 anclado al borde inferior.
FORM: La composición exacta del frame Público · 01 La Colección; móvil recompone hero, registro y CTA fijo.
*/

export const metadata: Metadata = {
  title: "El Registro de Casa Raíz",
  description:
    "Una colección de casas con historia. Cada propiedad recibe un número permanente que nunca se reutiliza.",
};

export default function CollectionPage() {
  return (
    <PublicShell headerVariant="overlay">
      <main className="cr-home-main" id="main-content" tabIndex={-1}>
        <HomeHero />
        <CollectionManifesto />
        <PropertyRegistry />
        <PropertyPreview />
        <DirectBookingCTA />
      </main>
    </PublicShell>
  );
}
