import { stitchMedia } from "@/mocks/media";
import type { HomeContent } from "@/types/public";

export const homeContent = {
  hero: {
    kicker: "Hostales con identidad local",
    title: "Quédate cerca de lo que viniste a vivir.",
    description:
      "Habitaciones, espacios compartidos y experiencias para descubrir cada destino a tu ritmo.",
    image: stitchMedia.communalHero,
    primaryCtaLabel: "Consultar fechas",
    secondaryCtaLabel: "Conocer la sede",
  },
  collection: {
    statement: "Una colección que comienza con una casa y está preparada para crecer.",
    indicators: [
      { id: "active", icon: "location", label: "01 sede activa" },
      { id: "growth", icon: "spark", label: "Nuevas sedes en desarrollo" },
      { id: "rooms", icon: "bed", label: "Habitaciones privadas y compartidas" },
      { id: "direct", icon: "message", label: "Reserva directa" },
    ],
  },
  finalBooking: {
    title: "¿Ya tienes fechas?",
    description:
      "Envía una consulta y el equipo verificará la disponibilidad antes de continuar por WhatsApp.",
    primaryLabel: "Consultar fechas",
    secondaryLabel: "Hablar por WhatsApp",
  },
} as const satisfies HomeContent;
