import Image from "next/image";

import { ButtonLink } from "@/components/casa-raiz/ui/button";
import { SectionLabel } from "@/components/casa-raiz/ui/typography";
import { casaRaizPublicContent } from "@/mocks/casa-raiz/content";
import { casaRaizRooms } from "@/mocks/casa-raiz/rooms";
import type { RoomType } from "@/types/casa-raiz";

const roomTypeLabels: Record<RoomType, string> = {
  private: "Privada",
  shared: "Compartida",
  suite: "Formato superior",
};

export function CasaRaizFeaturedRooms() {
  const { rooms: content } = casaRaizPublicContent;

  return (
    <section aria-labelledby="cr-rooms-title" className="cr-rooms" id="habitaciones">
      <div className="cr-section-shell">
        <div className="cr-section-heading cr-rooms__heading">
          <SectionLabel>{content.label}</SectionLabel>
          <div>
            <h2 id="cr-rooms-title">{content.title}</h2>
            <p>{content.description}</p>
          </div>
        </div>

        <ul aria-label="Habitaciones destacadas" className="cr-room-list">
          {casaRaizRooms.map((room, index) => (
            <li key={room.id}>
              <article className="cr-room-card">
                <div className="cr-room-card__media">
                  <Image
                    alt={room.image.alt}
                    fill
                    sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 34vw"
                    src={room.image.src}
                    style={{ objectPosition: room.image.objectPosition }}
                  />
                  <span className="cr-demo-label">Demo</span>
                </div>
                <div className="cr-room-card__content">
                  <div>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <span>{roomTypeLabels[room.type]}</span>
                  </div>
                  <h3>{room.publicName}</h3>
                  <p>{room.summary}</p>
                  <ButtonLink href={`/solicitar-estancia?habitacion=${room.type}`} variant="text">
                    Consultar este formato
                  </ButtonLink>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
