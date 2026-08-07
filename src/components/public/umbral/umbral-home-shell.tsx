"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";

import { buildWhatsAppUrl } from "@/lib/whatsapp/build-whatsapp-url";
import type {
  ContactContent,
  UmbralHomeContent,
  UmbralRoomId,
} from "@/types/public";

const desktopMediaQuery = "(min-width: 56.25rem)";

export type UmbralBookingStep = "arrival" | "departure" | "complete";
export type UmbralPresentation = "desktop" | "mobile";

interface UmbralHomeContextValue {
  readonly activeRoom: UmbralRoomId | null;
  readonly arrivalDay: number | null;
  readonly bookingOpen: boolean;
  readonly bookingStep: UmbralBookingStep;
  readonly closeBooking: () => void;
  readonly closeMenu: () => void;
  readonly content: UmbralHomeContent;
  readonly dateRangeLabel: string;
  readonly departureDay: number | null;
  readonly guests: number;
  readonly menuOpen: boolean;
  readonly openBooking: (roomId?: UmbralRoomId) => void;
  readonly openMenu: () => void;
  readonly presentation: UmbralPresentation;
  readonly selectDate: (day: number) => void;
  readonly selectRoom: (roomId: UmbralRoomId) => void;
  readonly selectedRoom: UmbralRoomId;
  readonly setActiveRoom: (roomId: UmbralRoomId | null) => void;
  readonly stepGuests: (amount: -1 | 1) => void;
  readonly whatsappHref: string | null;
  readonly whatsappWarning: string;
}

const UmbralHomeContext = createContext<UmbralHomeContextValue | null>(null);

function subscribeToPresentation(onStoreChange: () => void) {
  const mediaQuery = window.matchMedia(desktopMediaQuery);
  mediaQuery.addEventListener("change", onStoreChange);

  return () => mediaQuery.removeEventListener("change", onStoreChange);
}

function getPresentationSnapshot(): UmbralPresentation {
  return window.matchMedia(desktopMediaQuery).matches ? "desktop" : "mobile";
}

function getServerPresentationSnapshot(): UmbralPresentation {
  return "mobile";
}

function formatDay(day: number) {
  return `${String(day).padStart(2, "0")} sep`;
}

function getDateRangeLabel(arrivalDay: number | null, departureDay: number | null) {
  if (arrivalDay === null) {
    return "Por definir";
  }

  if (departureDay === null) {
    return `${formatDay(arrivalDay)} — …`;
  }

  return `${formatDay(arrivalDay)} — ${formatDay(departureDay)}`;
}

interface UmbralHomeShellProps {
  readonly children: ReactNode;
  readonly className: string;
  readonly content: UmbralHomeContent;
  readonly whatsapp: ContactContent["whatsapp"];
}

export function UmbralHomeShell({
  children,
  className,
  content,
  whatsapp,
}: UmbralHomeShellProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const presentation = useSyncExternalStore(
    subscribeToPresentation,
    getPresentationSnapshot,
    getServerPresentationSnapshot,
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingStep, setBookingStep] = useState<UmbralBookingStep>("arrival");
  const [activeRoom, setActiveRoom] = useState<UmbralRoomId | null>(null);
  const [selectedRoom, setSelectedRoom] = useState<UmbralRoomId>(content.rooms[0].id);
  const [guests, setGuests] = useState(content.booking.defaultGuests);
  const [arrivalDay, setArrivalDay] = useState<number | null>(null);
  const [departureDay, setDepartureDay] = useState<number | null>(null);

  const dateRangeLabel = getDateRangeLabel(arrivalDay, departureDay);
  const selectedRoomLabel =
    content.rooms.find((room) => room.id === selectedRoom)?.name ?? content.rooms[0].name;
  const whatsappResult = buildWhatsAppUrl({
    phoneE164: whatsapp.phoneE164,
    isProvisional: whatsapp.isProvisional,
    message: [
      content.whatsappMessage,
      "",
      `Fechas: ${dateRangeLabel}`,
      `Habitación: ${selectedRoomLabel}`,
      `Huéspedes: ${guests}`,
    ].join("\n"),
  });
  const whatsappHref = whatsappResult.ok ? whatsappResult.url : null;

  const openMenu = () => {
    setBookingOpen(false);
    setMenuOpen(true);
  };

  const closeMenu = () => setMenuOpen(false);

  const openBooking = (roomId?: UmbralRoomId) => {
    if (roomId) {
      setSelectedRoom(roomId);
    }
    setMenuOpen(false);
    setBookingOpen(true);
  };

  const closeBooking = () => setBookingOpen(false);

  const selectRoom = (roomId: UmbralRoomId) => setSelectedRoom(roomId);

  const selectDate = (day: number) => {
    if (bookingStep === "arrival" || arrivalDay === null || departureDay !== null) {
      setArrivalDay(day);
      setDepartureDay(null);
      setBookingStep("departure");
      return;
    }

    if (day > arrivalDay) {
      setDepartureDay(day);
      setBookingStep("complete");
      return;
    }

    setArrivalDay(day);
    setDepartureDay(null);
    setBookingStep("departure");
  };

  const stepGuests = (amount: -1 | 1) => {
    setGuests((current) =>
      Math.min(
        content.booking.maximumGuests,
        Math.max(content.booking.minimumGuests, current + amount),
      ),
    );
  };

  useEffect(() => {
    const shouldLockScroll = menuOpen || (bookingOpen && presentation === "mobile");
    const root = rootRef.current;
    const activeDialog = menuOpen
      ? root?.querySelector("#umbral-menu")
      : bookingOpen && presentation === "mobile"
        ? root?.querySelector(".umbral-booking-sheet-dialog")
        : null;
    document.documentElement.classList.toggle("umbral-scroll-locked", shouldLockScroll);

    if (root) {
      Array.from(root.children).forEach((child) => {
        if (!(child instanceof HTMLElement)) {
          return;
        }
        child.inert = shouldLockScroll && child !== activeDialog;
      });
    }

    return () => {
      document.documentElement.classList.remove("umbral-scroll-locked");
      if (root) {
        Array.from(root.children).forEach((child) => {
          if (child instanceof HTMLElement) {
            child.inert = false;
          }
        });
      }
    };
  }, [bookingOpen, menuOpen, presentation]);

  useEffect(() => {
    if (!bookingOpen || presentation !== "desktop") {
      return;
    }

    // En escritorio la consulta vive en el dock del hero: si se abre desde el
    // índice o desde el cierre, hay que llevar la vista hasta ella.
    const dock = rootRef.current?.querySelector<HTMLElement>(".umbral-booking-dock");

    if (dock) {
      const bounds = dock.getBoundingClientRect();
      const alreadyVisible = bounds.top >= 0 && bounds.bottom <= window.innerHeight;

      if (!alreadyVisible) {
        dock.scrollIntoView({
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "auto"
            : "smooth",
          block: "end",
        });
      }
    }
  }, [bookingOpen, presentation]);

  useEffect(() => {
    if (!bookingOpen || presentation !== "desktop") {
      return;
    }

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeBooking();
      }
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [bookingOpen, presentation]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) {
      return;
    }

    root.dataset.hydrated = "true";

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const revealNodes = Array.from(
      root.querySelectorAll<HTMLElement>("[data-umbral-reveal]"),
    );
    const parallaxLayers = Array.from(
      root.querySelectorAll<HTMLElement>("[data-umbral-parallax]"),
    );
    let revealObserver: IntersectionObserver | null = null;
    let frame: number | null = null;

    const revealEverything = () => {
      revealNodes.forEach((node) => {
        node.dataset.revealState = "revealed";
      });
    };

    const configureReveals = () => {
      revealObserver?.disconnect();
      root.dataset.reducedMotion = reducedMotion.matches ? "true" : "false";

      if (reducedMotion.matches) {
        revealEverything();
        parallaxLayers.forEach((layer) => {
          layer.style.transform = "none";
        });
        return;
      }

      revealNodes.forEach((node) => {
        if (node.dataset.revealState !== "revealed") {
          node.dataset.revealState = "pending";
        }
        const delay = Number(node.dataset.revealDelay ?? 0);
        node.style.setProperty("--umbral-reveal-delay", `${delay}ms`);
      });

      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) {
              return;
            }
            (entry.target as HTMLElement).dataset.revealState = "revealed";
            revealObserver?.unobserve(entry.target);
          });
        },
        { rootMargin: "0px 0px -12% 0px", threshold: 0.08 },
      );

      revealNodes.forEach((node) => {
        if (node.dataset.revealState !== "revealed") {
          revealObserver?.observe(node);
        }
      });
    };

    const updateViewportEffects = () => {
      frame = null;
      const scrollTop = window.scrollY;
      const viewportHeight = window.innerHeight;
      const scrollableHeight = document.documentElement.scrollHeight - viewportHeight;
      const progress = scrollableHeight > 0 ? scrollTop / scrollableHeight : 0;

      root.style.setProperty(
        "--umbral-scroll-progress",
        `${Math.min(1, Math.max(0, progress)) * 100}%`,
      );
      root.dataset.scrolled = scrollTop > 40 ? "true" : "false";
      root.dataset.pastHero = scrollTop > viewportHeight * 0.82 ? "true" : "false";

      if (reducedMotion.matches) {
        return;
      }

      const positions = parallaxLayers.map((layer) => {
        const bounds = layer.getBoundingClientRect();
        const factor = Number(layer.dataset.umbralParallax ?? 0);
        const distance = bounds.top + bounds.height / 2 - viewportHeight / 2;
        return {
          layer,
          offset: Math.max(-64, Math.min(64, distance * factor * -1)),
        };
      });

      positions.forEach(({ layer, offset }) => {
        layer.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0)`;
      });
    };

    const requestViewportUpdate = () => {
      if (frame !== null) {
        return;
      }
      frame = window.requestAnimationFrame(updateViewportEffects);
    };

    const footer = root.querySelector("#umbral-footer");
    const footerObserver = footer
      ? new IntersectionObserver(
          (entries) => {
            const entry = entries[0];
            if (!entry) {
              return;
            }
            root.dataset.footerVisible = entry.isIntersecting ? "true" : "false";
          },
          { threshold: 0.08 },
        )
      : null;

    if (footer && footerObserver) {
      footerObserver.observe(footer);
    }

    configureReveals();
    updateViewportEffects();
    reducedMotion.addEventListener("change", configureReveals);
    window.addEventListener("scroll", requestViewportUpdate, { passive: true });
    window.addEventListener("resize", requestViewportUpdate, { passive: true });

    return () => {
      revealObserver?.disconnect();
      footerObserver?.disconnect();
      reducedMotion.removeEventListener("change", configureReveals);
      window.removeEventListener("scroll", requestViewportUpdate);
      window.removeEventListener("resize", requestViewportUpdate);
      if (frame !== null) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, []);

  return (
    <UmbralHomeContext.Provider
      value={{
        activeRoom,
        arrivalDay,
        bookingOpen,
        bookingStep,
        closeBooking,
        closeMenu,
        content,
        dateRangeLabel,
        departureDay,
        guests,
        menuOpen,
        openBooking,
        openMenu,
        presentation,
        selectDate,
        selectRoom,
        selectedRoom,
        setActiveRoom,
        stepGuests,
        whatsappHref,
        whatsappWarning: whatsapp.productionWarning,
      }}
    >
      <div
        className={`umbral-home ${className}`}
        data-footer-visible="false"
        data-hydrated="false"
        data-past-hero="false"
        data-scrolled="false"
        ref={rootRef}
      >
        <div aria-hidden="true" className="umbral-progress">
          <span />
        </div>
        <div aria-hidden="true" className="umbral-entry-veil" />
        {children}
      </div>
    </UmbralHomeContext.Provider>
  );
}

export function useUmbralHome() {
  const context = useContext(UmbralHomeContext);

  if (!context) {
    throw new Error("useUmbralHome must be used inside UmbralHomeShell.");
  }

  return context;
}
