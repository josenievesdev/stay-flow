import Image from "next/image";
import Link from "next/link";

import { Icon } from "@/components/casa-raiz/ui/icon";
import { getDemoRate } from "@/mocks/casa-raiz/rooms";
import type { Room, RoomType } from "@/types/casa-raiz";

const roomTypeLabels: Record<RoomType, string> = {
  private: "Privada",
  shared: "Compartida",
  suite: "Superior",
};

interface RoomCardProps {
  readonly room: Room;
}

export function RoomCard({ room }: RoomCardProps) {
  const rate = getDemoRate(room.rateId);

  return (
    <article className="cr-room-card" data-classification={room.classification}>
      <div className="cr-room-card__media">
        <Image
          alt={room.image.alt}
          fill
          sizes="(max-width: 719px) 92vw, (max-width: 1099px) 45vw, 30vw"
          src={room.image.src}
          style={{ objectPosition: room.image.objectPosition }}
        />
      </div>
      <div className="cr-room-card__body">
        <div className="cr-room-card__meta">
          <span>{roomTypeLabels[room.type]}</span>
          <span>{room.availabilityLabel}</span>
        </div>
        <h3>{room.publicName}</h3>
        <p>{room.summary}</p>
        <div className="cr-room-card__footer">
          <p>
            <strong>{rate.amount} €</strong>
            <span>{rate.unitLabel}</span>
          </p>
          <Link href={`/solicitar-estancia?habitacion=${room.type}`}>
            <span>Ver</span>
            <Icon name="arrow-right" size={14} />
          </Link>
        </div>
      </div>
    </article>
  );
}
