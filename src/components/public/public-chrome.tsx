"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

import { BookingPanel } from "@/components/booking/booking-panel";
import { BrandMark } from "@/components/public/brand-mark";
import { PublicHeader } from "@/components/public/public-header";
import { BookingCTA, CircularAction } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { isPublicNavigationCurrent } from "@/lib/navigation/is-public-navigation-current";
import { useHydrated } from "@/lib/react/use-hydrated";
import type {
  BookingContent,
  BookingPanelDefaults,
  CompanyContent,
  PropertyOption,
} from "@/types/public";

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
  readonly children: ReactNode;
  readonly company: CompanyContent;
  readonly footer: ReactNode;
  readonly properties: readonly PropertyOption[];
}

export function PublicChrome({
  booking,
  children,
  company,
  footer,
  properties,
}: PublicChromeProps) {
  const pathname = usePathname();
  const isHydrated = useHydrated();
  const [bookingDefaults, setBookingDefaults] = useState<BookingPanelDefaults>({});
  const [bookingOpen, setBookingOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const bookingDialogRef = useRef<HTMLDialogElement>(null);
  const menuDialogRef = useRef<HTMLDialogElement>(null);

  const closePanel = () => {
    setBookingOpen(false);
    setMenuOpen(false);
  };

  const openBooking = (defaults: BookingPanelDefaults = {}) => {
    setMenuOpen(false);
    setBookingDefaults(defaults);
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
      <a
        className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-md bg-surface px-4 py-3 text-sm font-bold text-foreground transition-transform focus:translate-y-0"
        href="#main-content"
      >
        Saltar al contenido
      </a>
      <PublicHeader
        bookingCta={company.bookingCta}
        brand={company.brand}
        navigation={company.navigation}
        interactionsReady={isHydrated}
        onOpenBooking={() => openBooking()}
        onOpenMenu={() => setMenuOpen(true)}
      />
      {children}
      {footer}

      <dialog
        aria-labelledby="mobile-menu-title"
        className="public-dialog public-dialog-menu"
        onCancel={() => setMenuOpen(false)}
        onClose={() => setMenuOpen(false)}
        ref={menuDialogRef}
      >
        <div className="safe-inline flex min-h-dvh flex-col bg-primary-strong pb-[calc(1.5rem+env(safe-area-inset-bottom))] pt-[calc(1.25rem+env(safe-area-inset-top))] text-surface">
          <div className="flex items-center justify-between">
            <h2 id="mobile-menu-title">
              <BrandMark
                descriptor={company.brand.descriptor}
                inverse
                name={company.brand.name}
              />
            </h2>
            <CircularAction
              aria-label="Cerrar menú"
              icon="close"
              inverse
              onClick={() => setMenuOpen(false)}
            />
          </div>
          <nav aria-label="Navegación móvil" className="my-auto py-10">
            <ul className="grid gap-2">
              {company.navigation.map((item) => {
                const isCurrent = isPublicNavigationCurrent(pathname, item.href);

                return (
                  <li key={item.href}>
                    <Link
                      aria-current={isCurrent ? "page" : undefined}
                      className="group flex min-h-16 items-center justify-between gap-4 rounded-surface px-4 py-3 text-[clamp(1.75rem,8vw,2.75rem)] font-semibold leading-tight text-surface/82 transition-[background-color,color] duration-200 hover:bg-surface/8 hover:text-surface aria-[current=page]:bg-surface/10 aria-[current=page]:text-sand"
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                    >
                      <span>{item.label}</span>
                      <span className="text-sand transition-transform duration-200 group-hover:translate-x-1">
                        <Icon name="arrow-right" size={18} />
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="border-t border-surface/18 pt-5">
            <BookingCTA fullWidth onClick={() => openBooking()} size="large">
              {company.bookingCta.label}
            </BookingCTA>
          </div>
        </div>
      </dialog>

      <dialog
        aria-labelledby="booking-panel-title"
        className="public-dialog public-dialog-sheet"
        onCancel={() => setBookingOpen(false)}
        onClick={(event) => {
          if (event.currentTarget === event.target) {
            setBookingOpen(false);
          }
        }}
        onClose={() => setBookingOpen(false)}
        ref={bookingDialogRef}
      >
        <div className="bg-background">
          <div className="flex justify-end px-5 pt-4 sm:px-8">
            <CircularAction
              aria-label="Cerrar disponibilidad"
              icon="close"
              onClick={() => setBookingOpen(false)}
            />
          </div>
          <BookingPanel
            content={booking.panel}
            defaults={bookingDefaults}
            key={bookingDefaults.property ?? "general"}
            onContinue={() => setBookingOpen(false)}
            properties={properties}
          />
        </div>
      </dialog>
    </PublicOverlayContext.Provider>
  );
}
