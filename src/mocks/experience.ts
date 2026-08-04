import { stitchMedia } from "@/mocks/media";
import type { LocalExperienceContent } from "@/types/public";

export const localExperienceContent = {
  label: "El entorno",
  title: "Conecta con la vida local a tu ritmo.",
  description:
    "Las experiencias y recomendaciones locales se confirmarán junto con la ubicación de la sede.",
  linkLabel: "Explorar experiencias",
  image: stitchMedia.localStreet,
} as const satisfies LocalExperienceContent;
