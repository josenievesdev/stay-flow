import Image from "next/image";

import { BookingPanelTrigger } from "@/components/booking/booking-panel-trigger";
import type { FeaturedRoomContent } from "@/types/public";

interface FeaturedRoomCardProps {
  readonly propertySlug: string;
  readonly room: FeaturedRoomContent;
}

export function FeaturedRoomCard({ propertySlug, room }: FeaturedRoomCardProps) {
  return (
    <li className="featured-room-item">
      <article className="featured-room-card">
        <div className="featured-room-media">
          <Image
            alt={room.mobileImage.alt}
            className="featured-room-image featured-room-image-mobile"
            fill
            sizes="(max-width: 1023px) 280px, 1px"
            src={room.mobileImage.src}
          />
          <Image
            alt={room.desktopImage.alt}
            className="featured-room-image featured-room-image-desktop"
            fill
            sizes="(min-width: 1024px) 30vw, 1px"
            src={room.desktopImage.src}
          />
          <div aria-hidden="true" className="featured-room-scrim" />
        </div>
        <div className="featured-room-content">
          <h3>{room.name}</h3>
          <p>{room.tariffLabel}</p>
          <p>{room.featuresLabel}</p>
          <BookingPanelTrigger
            ariaLabel={`Ver opciones para ${room.name}`}
            className="featured-room-action"
            defaults={{ property: propertySlug, roomType: room.id }}
            fullWidth
            label="Ver opciones"
          />
        </div>
      </article>
    </li>
  );
}
