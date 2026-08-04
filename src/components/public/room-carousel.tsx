"use client";

import {
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent,
  type ReactNode,
  type UIEvent,
} from "react";

import { useHydrated } from "@/lib/react/use-hydrated";

interface RoomCarouselProps {
  readonly children: ReactNode;
  readonly count: number;
}

const desktopQuery = "(min-width: 64rem)";

function subscribeToDesktop(change: () => void) {
  const media = window.matchMedia(desktopQuery);
  media.addEventListener("change", change);
  return () => media.removeEventListener("change", change);
}

function getDesktopSnapshot() {
  return window.matchMedia(desktopQuery).matches;
}

function getServerDesktopSnapshot() {
  return false;
}

export function RoomCarousel({ children, count }: RoomCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const listRef = useRef<HTMLUListElement>(null);
  const isHydrated = useHydrated();
  const isDesktop = useSyncExternalStore(
    subscribeToDesktop,
    getDesktopSnapshot,
    getServerDesktopSnapshot,
  );

  const updateActiveIndex = (event: UIEvent<HTMLUListElement>) => {
    const list = event.currentTarget;
    const cards = Array.from(list.children) as HTMLElement[];
    let nearestIndex = 0;
    let nearestDistance = Number.POSITIVE_INFINITY;

    cards.forEach((card, index) => {
      const distance = Math.abs(card.offsetLeft - list.scrollLeft);
      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearestIndex = index;
      }
    });
    setActiveIndex(nearestIndex);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") {
      return;
    }
    if (isDesktop) {
      return;
    }

    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const nextIndex = Math.min(count - 1, Math.max(0, activeIndex + direction));
    const list = listRef.current;
    const firstCard = list?.children.item(0) as HTMLElement | null;
    const nextCard = list?.children.item(nextIndex) as HTMLElement | null;
    if (list && firstCard && nextCard) {
      list.scrollTo({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
        left: nextCard.offsetLeft - firstCard.offsetLeft,
      });
    }
    setActiveIndex(nextIndex);
  };

  return (
    <div className="room-carousel" role="region" aria-label="Habitaciones destacadas">
      <ul
        className="featured-room-list"
        data-carousel-ready={isHydrated ? "true" : "false"}
        onKeyDown={handleKeyDown}
        onScroll={updateActiveIndex}
        ref={listRef}
        tabIndex={isDesktop ? -1 : 0}
      >
        {children}
      </ul>
      <div aria-live="polite" className="room-carousel-position">
        <span className="sr-only">
          Habitación {activeIndex + 1} de {count}
        </span>
        <span aria-hidden="true">
          {String(activeIndex + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
        </span>
        <span aria-hidden="true" className="room-carousel-line" />
        <span aria-hidden="true">Desliza para ver más</span>
      </div>
    </div>
  );
}
