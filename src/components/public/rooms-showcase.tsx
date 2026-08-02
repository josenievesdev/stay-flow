import { RoomCard } from "@/components/public/room-card";
import { SectionHeading } from "@/components/ui/section-heading";
import type { PropertyContent } from "@/types/public";

interface RoomsShowcaseProps {
  readonly pricing: PropertyContent["pricing"];
  readonly propertySlug: string;
  readonly rooms: PropertyContent["rooms"];
  readonly section: PropertyContent["roomsSection"];
}

export function RoomsShowcase({ pricing, propertySlug, rooms, section }: RoomsShowcaseProps) {
  return (
    <section className="section-space bg-surface" id="habitaciones">
      <div className="content-shell">
        <SectionHeading
          description={section.description}
          eyebrow={section.label}
          title={section.title}
        />
        <div className="mt-10 grid items-stretch gap-5 md:grid-cols-2 xl:grid-cols-3">
          {rooms.map((room, index) => (
            <RoomCard
              index={index}
              key={room.id}
              pricing={pricing}
              propertySlug={propertySlug}
              room={room}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
