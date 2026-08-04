"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";

import { Icon } from "@/components/ui/icon";
import { isPublicNavigationCurrent } from "@/lib/navigation/is-public-navigation-current";
import type { CompanyBrand } from "@/types/public";
import type { LinkItem } from "@/types/content";

interface PublicHeaderProps {
  readonly brand: CompanyBrand;
  readonly bookingCta: LinkItem;
  readonly interactionsReady: boolean;
  readonly navigation: readonly LinkItem[];
  readonly onOpenBooking: () => void;
  readonly onOpenMenu: () => void;
}

function subscribeToScroll(onStoreChange: () => void) {
  window.addEventListener("scroll", onStoreChange, { passive: true });
  return () => window.removeEventListener("scroll", onStoreChange);
}

function getScrollSnapshot() {
  return window.scrollY > 16;
}

function getServerScrollSnapshot() {
  return false;
}

export function PublicHeader({
  brand,
  bookingCta,
  interactionsReady,
  navigation,
  onOpenBooking,
  onOpenMenu,
}: PublicHeaderProps) {
  const pathname = usePathname();
  const isScrolled = useSyncExternalStore(
    subscribeToScroll,
    getScrollSnapshot,
    getServerScrollSnapshot,
  );

  return (
    <header
      className="public-header"
      data-scrolled={isScrolled ? "true" : "false"}
    >
      <div className="public-header-surface">
        <Link
          aria-label={`${brand.name}, inicio`}
          className="public-header-brand"
          href="/"
          translate="no"
        >
          {brand.name}
        </Link>

        <div className="public-header-desktop">
          <nav aria-label="Navegación principal">
            <ul>
              {navigation.map((item) => {
                const isCurrent = isPublicNavigationCurrent(pathname, item.href);

                return (
                  <li key={item.href}>
                    <Link
                      aria-current={isCurrent ? "page" : undefined}
                      href={item.href}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <form
            action={bookingCta.href}
            method="get"
            onSubmit={(event) => {
              if (!interactionsReady) {
                return;
              }
              event.preventDefault();
              onOpenBooking();
            }}
          >
            <button className="public-header-booking" type="submit">
              {bookingCta.label}
            </button>
          </form>
        </div>

        <div className="public-header-mobile">
          <button
            aria-label="Abrir menú"
            className="public-header-menu"
            disabled={!interactionsReady}
            onClick={onOpenMenu}
            type="button"
          >
            <Icon name="menu" size={20} />
          </button>
        </div>
      </div>
    </header>
  );
}
