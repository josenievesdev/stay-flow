"use client";

import Link from "next/link";

import { Icon } from "@/components/ui/icon";
import { isPublicNavigationCurrent } from "@/lib/navigation/is-public-navigation-current";
import type { CompanyBrand } from "@/types/public";
import type { LinkItem } from "@/types/content";

interface MobileMenuProps {
  readonly bookingLabel: string;
  readonly brand: CompanyBrand;
  readonly navigation: readonly LinkItem[];
  readonly onClose: () => void;
  readonly onOpenBooking: () => void;
  readonly pathname: string;
}

export function MobileMenu({
  bookingLabel,
  brand,
  navigation,
  onClose,
  onOpenBooking,
  pathname,
}: MobileMenuProps) {
  return (
    <div className="mobile-menu-panel">
      <div className="mobile-menu-header">
        <h2 className="mobile-menu-brand" id="mobile-menu-title">
          {brand.name}
        </h2>
        <button aria-label="Cerrar menú" className="mobile-menu-close" onClick={onClose} type="button">
          <Icon name="close" size={24} />
        </button>
      </div>

      <nav aria-label="Navegación móvil" className="mobile-menu-navigation">
        <ul>
          {navigation.map((item) => {
            const isCurrent = isPublicNavigationCurrent(pathname, item.href);
            return (
              <li key={item.href}>
                <Link
                  aria-current={isCurrent ? "page" : undefined}
                  href={item.href}
                  onClick={onClose}
                >
                  <span>{item.label}</span>
                  <Icon name="arrow-right" size={19} />
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <button className="mobile-menu-booking" onClick={onOpenBooking} type="button">
        {bookingLabel}
      </button>
    </div>
  );
}
