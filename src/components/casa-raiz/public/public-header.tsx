import Link from "next/link";

import { PublicMobileMenu } from "@/components/casa-raiz/public/public-mobile-menu";
import { ButtonLink } from "@/components/casa-raiz/ui/button";
import { casaRaizPublicContent } from "@/mocks/casa-raiz/content";

interface PublicHeaderProps {
  readonly variant?: "overlay" | "solid";
}

export function PublicHeader({ variant = "solid" }: PublicHeaderProps) {
  const { brand, navigation, primaryAction } = casaRaizPublicContent;

  return (
    <header className={`cr-public-header cr-public-header--${variant}`}>
      <div className="cr-public-header__inner">
        <Link aria-label={`${brand.name}, volver al inicio`} className="cr-public-brand" href="/">
          <strong>{brand.name}</strong>
          <span>{brand.descriptor}</span>
        </Link>

        <nav aria-label="Navegación principal" className="cr-public-nav">
          <ul>
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <ButtonLink className="cr-public-header__cta" href={primaryAction.href} variant="dark">
          {primaryAction.label}
        </ButtonLink>

        <PublicMobileMenu />
      </div>
    </header>
  );
}
