import { FeaturedRoomCard } from "@/components/public/featured-room-card";
import { RoomCarousel } from "@/components/public/room-carousel";
import type { FeaturedRoomContent } from "@/types/public";

interface FeaturedRoomsProps {
  readonly propertySlug: string;
  readonly rooms: readonly FeaturedRoomContent[];
}

export function FeaturedRooms({ propertySlug, rooms }: FeaturedRoomsProps) {
  return (
    <section aria-labelledby="featured-rooms-title" className="featured-rooms" id="habitaciones">
      <div className="featured-rooms-heading">
        <h2 id="featured-rooms-title">Habitaciones</h2>
      </div>
      <RoomCarousel count={rooms.length}>
        {rooms.map((room) => (
          <FeaturedRoomCard key={room.id} propertySlug={propertySlug} room={room} />
        ))}
      </RoomCarousel>
    </section>
  );
}
