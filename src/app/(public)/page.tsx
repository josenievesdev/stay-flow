import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Newsreader } from "next/font/google";

import { UmbralActiveProperty } from "@/components/public/umbral/umbral-active-property";
import { UmbralBookingMobileSheet } from "@/components/public/umbral/umbral-booking-mobile-sheet";
import { UmbralCollection } from "@/components/public/umbral/umbral-collection";
import { UmbralCollectionIntro } from "@/components/public/umbral/umbral-collection-intro";
import { UmbralExperience } from "@/components/public/umbral/umbral-experience";
import { UmbralFinalCta } from "@/components/public/umbral/umbral-final-cta";
import { UmbralFooter } from "@/components/public/umbral/umbral-footer";
import { UmbralHeader } from "@/components/public/umbral/umbral-header";
import { UmbralHero } from "@/components/public/umbral/umbral-hero";
import { UmbralHomeShell } from "@/components/public/umbral/umbral-home-shell";
import { UmbralMenuOverlay } from "@/components/public/umbral/umbral-menu-overlay";
import { UmbralMobileActions } from "@/components/public/umbral/umbral-mobile-actions";
import { UmbralRooms } from "@/components/public/umbral/umbral-rooms";
import { umbralHomeContent } from "@/mocks/umbral-home";
import { whatsappConfig } from "@/mocks/whatsapp";

const newsreader = Newsreader({
  variable: "--font-umbral-display",
  subsets: ["latin"],
  weight: "variable",
  style: "normal",
  display: "swap",
  axes: ["opsz"],
});

const instrumentSans = Instrument_Sans({
  variable: "--font-umbral-sans",
  subsets: ["latin"],
  weight: "variable",
  style: "normal",
  display: "swap",
});

/*
THESIS: Entrar en la primera casa hace tangible una colección que crecerá sin prometer lo que aún no existe.
OWN-WORLD: Umbral usa negro cálido, crema, madera, terracota, hairlines, radios de 2 px y fotografía de profundidad contenida.
STORY: La persona cruza el umbral, conoce la sede, compara tres habitaciones y abre una consulta por conversación.
FIRST VIEWPORT: Marca suspendida, fotografía a sangre, título en dos movimientos y barra de fechas integrada al borde inferior.
FORM: Traducción fiel de “Umbral - Página principal”; índice, dock expansible y sheet móvil son estados de `/`, no rutas.
*/

export const metadata: Metadata = {
  title: "Una colección de hostales que empieza por una casa",
  description:
    "Casa Raíz presenta su primera sede y permite consultar fechas por conversación.",
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#0d0b08",
};

export default function CompanyHomePage() {
  return (
    <UmbralHomeShell
      className={`${newsreader.variable} ${instrumentSans.variable}`}
      content={umbralHomeContent}
      whatsapp={whatsappConfig}
    >
      <UmbralHeader />
      <main id="main-content">
        <UmbralHero content={umbralHomeContent.hero} />
        <UmbralCollectionIntro content={umbralHomeContent.introduction} />
        <UmbralActiveProperty content={umbralHomeContent.property} />
        <UmbralRooms rooms={umbralHomeContent.rooms} />
        <UmbralExperience content={umbralHomeContent.experience} />
        <UmbralCollection content={umbralHomeContent.collection} />
        <UmbralFinalCta content={umbralHomeContent.closing} />
      </main>
      <UmbralFooter content={umbralHomeContent} />
      <UmbralMobileActions />
      <UmbralMenuOverlay />
      <UmbralBookingMobileSheet />
    </UmbralHomeShell>
  );
}
