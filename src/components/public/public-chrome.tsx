"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

import { MobileBookingTrigger } from "@/components/public/mobile-booking-trigger";
import { MobileMenu } from "@/components/public/mobile-menu";
import { PublicHeader } from "@/components/public/public-header";
import { useHydrated } from "@/lib/react/use-hydrated";
import type {
  BookingContent,
  BookingPanelDefaults,
  CompanyBrand,
  ContactContent,
  PropertyOption,
} from "@/types/public";
import type { LinkItem } from "@/types/content";

const OverlayBookingDialog = dynamic(
  () => import("@/components/booking/booking-dialog").then((module) => module.BookingDialog),
  { ssr: false },
);

interface PublicOverlayContextValue {
  readonly closePanel: () => void;
  readonly isHydrated: boolean;
  readonly openBooking: (defaults?: BookingPanelDefaults) => void;
}

const PublicOverlayContext = createContext<PublicOverlayContextValue | null>(null);

export function usePublicOverlay(): PublicOverlayContextValue {
  const context = useContext(PublicOverlayContext);

  if (!context) {
    throw new Error("usePublicOverlay must be used inside PublicChrome.");
  }

  return context;
}

interface PublicChromeProps {
  readonly booking: BookingContent;
  readonly bookingCta: LinkItem;
  readonly brand: CompanyBrand;
  readonly children: ReactNode;
  readonly contact: ContactContent;
  readonly footer: ReactNode;
  readonly navigation: readonly LinkItem[];
  readonly properties: readonly PropertyOption[];
}

export function PublicChrome({
  booking,
  bookingCta,
  brand,
  children,
  contact,
  footer,
  navigation,
  properties,
}: PublicChromeProps) {
  const pathname = usePathname();
  const isHydrated = useHydrated();
  const [bookingDefaults, setBookingDefaults] = useState<BookingPanelDefaults>({});
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingSession, setBookingSession] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const bookingDialogRef = useRef<HTMLDialogElement>(null);
  const menuDialogRef = useRef<HTMLDialogElement>(null);
  const isBookingRoute = pathname === "/reservar";

  const closePanel = () => {
    setBookingOpen(false);
    setMenuOpen(false);
  };

  const openBooking = (defaults: BookingPanelDefaults = {}) => {
    setMenuOpen(false);
    setBookingDefaults(defaults);
    setBookingSession((current) => current + 1);
    setBookingOpen(true);
  };

  useEffect(() => {
    const bookingDialog = bookingDialogRef.current;
    const menuDialog = menuDialogRef.current;

    if (!menuOpen && menuDialog?.open) {
      menuDialog.close();
    }

    if (!bookingOpen && bookingDialog?.open) {
      bookingDialog.close();
    }

    if (menuOpen && menuDialog && !menuDialog.open) {
      menuDialog.showModal();
    } else if (bookingOpen && bookingDialog && !bookingDialog.open) {
      bookingDialog.showModal();
    }
  }, [bookingOpen, menuOpen]);

  useEffect(() => {
    if (menuDialogRef.current?.open) {
      menuDialogRef.current.close();
    }
    if (bookingDialogRef.current?.open) {
      bookingDialogRef.current.close();
    }
  }, [pathname]);

  return (
    <PublicOverlayContext.Provider value={{ closePanel, isHydrated, openBooking }}>
      <div className="public-shell">
        <a className="skip-link" href="#main-content">
          Saltar al contenido
        </a>

        {isBookingRoute ? null : (
          <PublicHeader
            bookingCta={bookingCta}
            brand={brand}
            interactionsReady={isHydrated}
            navigation={navigation}
            onOpenBooking={() => openBooking()}
            onOpenMenu={() => setMenuOpen(true)}
          />
        )}

        {children}
        {isBookingRoute ? null : footer}

        {pathname === "/" ? (
          <>
            <div aria-hidden="true" className="mobile-booking-spacer" />
            <MobileBookingTrigger
              interactionsReady={isHydrated}
              onOpen={() => openBooking()}
              overlayOpen={bookingOpen || menuOpen}
            />
          </>
        ) : null}

        {isBookingRoute ? null : (
          <>
            <dialog
              aria-labelledby="mobile-menu-title"
              className="public-dialog public-dialog-menu"
              onCancel={() => setMenuOpen(false)}
              onClose={() => setMenuOpen(false)}
              ref={menuDialogRef}
            >
              <MobileMenu
                bookingLabel={bookingCta.label}
                brand={brand}
                navigation={navigation}
                onClose={() => setMenuOpen(false)}
                onOpenBooking={() => openBooking()}
                pathname={pathname}
              />
            </dialog>

            <dialog
              aria-labelledby="booking-overlay-title"
              className="public-dialog booking-overlay-dialog"
              onCancel={() => setBookingOpen(false)}
              onClose={() => setBookingOpen(false)}
              ref={bookingDialogRef}
            >
              {bookingOpen ? (
                <OverlayBookingDialog
                  content={booking}
                  defaults={bookingDefaults}
                  idPrefix="booking-overlay"
                  key={bookingSession}
                  onClose={() => setBookingOpen(false)}
                  privacyHref={contact.privacyHref}
                  properties={properties}
                  whatsapp={contact.whatsapp}
                />
              ) : null}
            </dialog>
          </>
        )}
      </div>
    </PublicOverlayContext.Provider>
  );
}
