import Link from "next/link";

import { ButtonLink } from "@/components/casa-raiz/ui/button";
import { Icon } from "@/components/ui/icon";
import { casaRaizPublicContent } from "@/mocks/casa-raiz/content";

function NavigationLinks() {
  return (
    <ul>
      {casaRaizPublicContent.navigation.map((item) => (
        <li key={item.href}>
          <Link href={item.href}>{item.label}</Link>
        </li>
      ))}
    </ul>
  );
}

export function CasaRaizPublicHeader() {
  const { brand, primaryAction } = casaRaizPublicContent;

  return (
    <header className="cr-public-header">
      <div className="cr-public-header__inner">
        <Link
          aria-label={`${brand.name}, volver al inicio`}
          className="cr-public-brand"
          href="/"
        >
          <span>{brand.name}</span>
          <small>{brand.descriptor}</small>
        </Link>

        <nav aria-label="Navegación principal" className="cr-public-nav">
          <NavigationLinks />
        </nav>

        <div className="cr-public-header__action">
          <ButtonLink href={primaryAction.href} variant="dark">
            {primaryAction.label}
          </ButtonLink>
        </div>

        <details className="cr-public-menu">
          <summary>
            <span>Menú</span>
            <Icon name="menu" size={20} />
          </summary>
          <nav aria-label="Navegación móvil">
            <NavigationLinks />
            <ButtonLink href={primaryAction.href} variant="primary">
              {primaryAction.label}
            </ButtonLink>
          </nav>
        </details>
      </div>
    </header>
  );
}
