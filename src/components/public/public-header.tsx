"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";

import { BrandMark } from "@/components/public/brand-mark";
import { BookingCTA, CircularAction, buttonStyles } from "@/components/ui/button";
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
      className={`fixed inset-x-0 top-0 z-40 pt-[env(safe-area-inset-top)] text-surface transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
        isScrolled
          ? "bg-primary-strong/88 shadow-[0_14px_42px_-28px_var(--shadow-color)] backdrop-blur-xl"
          : "bg-transparent"
      }`}
      data-scrolled={isScrolled ? "true" : "false"}
    >
      <div className="content-shell flex h-[4.5rem] items-center justify-between sm:h-20">
        <Link
          aria-label={`${brand.name}, inicio`}
          className="inline-flex min-h-11 items-center rounded-sm"
          href="/"
        >
          <BrandMark compactOnMobile descriptor={brand.descriptor} inverse name={brand.name} />
        </Link>

        <div className="hidden items-center gap-6 lg:flex xl:gap-8">
          <nav aria-label="Navegación principal">
            <ul className="flex items-center gap-5 xl:gap-7">
              {navigation.map((item) => {
                const isCurrent = isPublicNavigationCurrent(pathname, item.href);

                return (
                  <li key={item.href}>
                    <Link
                      aria-current={isCurrent ? "page" : undefined}
                      className="group relative inline-flex min-h-11 items-center text-sm font-bold text-surface transition-colors hover:text-sand"
                      href={item.href}
                    >
                      {item.label}
                      <span className="absolute inset-x-0 bottom-1 h-px origin-left scale-x-0 bg-surface transition-transform duration-200 group-hover:scale-x-100 group-aria-[current=page]:scale-x-100" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <Link
            className={buttonStyles({
              size: "small",
              variant: "booking",
            })}
            href={bookingCta.href}
          >
            {bookingCta.label}
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <BookingCTA
            className="px-3 text-xs min-[360px]:px-3.5"
            disabled={!interactionsReady}
            onClick={onOpenBooking}
            size="small"
          >
            Reservar
          </BookingCTA>
          <CircularAction
            aria-label="Abrir menú"
            className="size-11 border-surface/45 bg-foreground/18 backdrop-blur-md"
            disabled={!interactionsReady}
            icon="menu"
            inverse
            onClick={onOpenMenu}
          />
        </div>
      </div>
    </header>
  );
}
