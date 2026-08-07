"use client";

import Image from "next/image";
import type { FocusEvent, PointerEvent } from "react";

import { useUmbralHome } from "@/components/public/umbral/umbral-home-shell";
import type { UmbralRoomContent } from "@/types/public";

interface UmbralRoomItemProps {
  readonly room: UmbralRoomContent;
}

export function UmbralRoomItem({ room }: UmbralRoomItemProps) {
  const { activeRoom, setActiveRoom } = useUmbralHome();
  const isActive = activeRoom === room.id;

  const clearPointerRoom = (event: PointerEvent<HTMLElement>) => {
    if (!event.currentTarget.matches(":focus-within")) {
      setActiveRoom(null);
    }
  };

  const clearFocusedRoom = (event: FocusEvent<HTMLElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setActiveRoom(null);
    }
  };

  return (
    <article
      className="umbral-room-panel"
      data-active={isActive ? "true" : "false"}
      onBlur={clearFocusedRoom}
      onPointerEnter={() => setActiveRoom(room.id)}
      onPointerLeave={clearPointerRoom}
    >
      <button
        aria-label={`Activar habitación ${room.name}`}
        aria-pressed={isActive}
        onClick={() => setActiveRoom(room.id)}
        onFocus={() => setActiveRoom(room.id)}
        type="button"
      >
        <Image
          alt={room.image.alt}
          blurDataURL={room.image.blurDataURL}
          fill
          placeholder="blur"
          sizes="(min-width: 900px) 48vw, 1px"
          src={room.image.src}
          style={{ objectPosition: room.image.objectPosition }}
        />
        <span aria-hidden="true" className="umbral-room-scrim" />
        <span className="umbral-room-panel-copy">
          <small>{room.code}</small>
          <strong>{room.name}</strong>
          <span className="umbral-room-panel-action">
            <span>{room.tariffLabel}</span>
            <span>Consultar fechas →</span>
          </span>
        </span>
      </button>
    </article>
  );
}
