"use client";

import Image from "next/image";
import { useRef, type KeyboardEvent } from "react";

import { useUmbralHome } from "@/components/public/umbral/umbral-home-shell";
import { UmbralRoomItem } from "@/components/public/umbral/umbral-room-item";
import type { UmbralHomeContent } from "@/types/public";

interface UmbralRoomsProps {
  readonly rooms: UmbralHomeContent["rooms"];
}

export function UmbralRooms({ rooms }: UmbralRoomsProps) {
  const { activeRoom, openBooking, setActiveRoom } = useUmbralHome();
  const mobileTrackRef = useRef<HTMLDivElement>(null);

  const navigateMobileRooms = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") {
      return;
    }

    event.preventDefault();
    const currentIndex = Math.max(
      0,
      rooms.findIndex((room) => room.id === activeRoom),
    );
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const nextIndex = Math.min(rooms.length - 1, Math.max(0, currentIndex + direction));
    const nextRoom = rooms[nextIndex];
    if (!nextRoom) {
      return;
    }
    setActiveRoom(nextRoom.id);
    mobileTrackRef.current
      ?.querySelector<HTMLElement>(`[data-room-id="${nextRoom.id}"]`)
      ?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
        block: "nearest",
        inline: "start",
      });
  };

  return (
    <section className="umbral-rooms" id="habitaciones">
      <div className="umbral-rooms-heading">
        <p data-umbral-reveal="up">
          <span>Habitaciones</span>
          <small>Tres formas de quedarse</small>
        </p>
        <span data-umbral-reveal="up" data-reveal-delay="100">
          Pasa el cursor
        </span>
      </div>

      <div className="umbral-room-panels">
        {rooms.map((room) => (
          <UmbralRoomItem key={room.id} room={room} />
        ))}
      </div>

      <div
        aria-label="Habitaciones"
        className="umbral-room-mobile-track"
        onKeyDown={navigateMobileRooms}
        ref={mobileTrackRef}
        role="region"
        tabIndex={0}
      >
        {rooms.map((room) => (
          <article data-room-id={room.id} key={room.id}>
            <div className="umbral-room-mobile-image">
              <Image
                alt={room.image.alt}
                blurDataURL={room.image.blurDataURL}
                fill
                placeholder="blur"
                sizes="(max-width: 899px) 262px, 1px"
                src={room.image.src}
                style={{ objectPosition: room.image.objectPosition }}
              />
            </div>
            <div className="umbral-room-mobile-copy">
              <h3>{room.name}</h3>
              <p>{room.tariffLabel}</p>
              <button onClick={() => openBooking(room.id)} type="button">
                Consultar fechas →
              </button>
            </div>
          </article>
        ))}
      </div>

      <div className="umbral-room-list-wrap">
        <div className="umbral-room-list" data-umbral-reveal="up">
          {rooms.map((room) => (
            <article key={room.id}>
              <span>{room.code}</span>
              <h3>{room.name}</h3>
              <p>{room.tariffLabel}</p>
              <button onClick={() => openBooking(room.id)} type="button">
                Consultar fechas →
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
