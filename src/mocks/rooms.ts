import { stitchMedia } from "@/mocks/media";
import type { FeaturedRoomContent } from "@/types/public";

export const featuredRooms = [
  {
    id: "shared-room",
    name: "Compartida",
    tariffLabel: "Tarifa por confirmar",
    featuresLabel: "Características por confirmar",
    desktopImage: stitchMedia.sharedRoomDesktop,
    mobileImage: stitchMedia.sharedRoomMobile,
  },
  {
    id: "private-room",
    name: "Privada",
    tariffLabel: "Tarifa por confirmar",
    featuresLabel: "Características por confirmar",
    desktopImage: stitchMedia.privateRoomDesktop,
    mobileImage: stitchMedia.privateRoomMobile,
  },
  {
    id: "large-room",
    name: "Privada superior",
    tariffLabel: "Tarifa por confirmar",
    featuresLabel: "Características por confirmar",
    desktopImage: stitchMedia.superiorRoom,
    mobileImage: stitchMedia.superiorRoom,
  },
] as const satisfies readonly FeaturedRoomContent[];
