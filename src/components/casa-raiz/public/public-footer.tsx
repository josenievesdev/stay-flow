import Link from "next/link";

import { Icon } from "@/components/casa-raiz/ui/icon";
import { casaRaizPublicContent } from "@/mocks/casa-raiz/content";

export function PublicFooter() {
  const { brand, footer } = casaRaizPublicContent;

  return (
    <footer className="cr-public-footer" id="diario">
      <div className="cr-public-footer__lead">
        <div>
          <h2>{footer.title}</h2>
          <p>{footer.description}</p>
        </div>
        <div className="cr-public-footer__journal">
          <p>{footer.journalLabel}</p>
          <div aria-label="Suscripción al diario, disponible próximamente">
            <span>{footer.journalPlaceholder}</span>
            <Icon name="arrow-right" size={18} />
          </div>
          <small>{footer.journalNote}</small>
        </div>
      </div>

      <div className="cr-public-footer__columns">
        <Link aria-label={`${brand.name}, inicio`} className="cr-public-footer__brand" href="/">
          <strong>{brand.name}</strong>
          <span>{brand.descriptor}</span>
        </Link>
        {footer.groups.map((group) => (
          <nav aria-label={group.label} key={group.label}>
            <p>{group.label}</p>
            <ul>
              {group.links.map((item) => (
                <li key={`${group.label}-${item.label}`}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="cr-public-footer__legal">
        <p>{footer.copyright}</p>
        <ul aria-label="Enlaces legales y sociales pendientes">
          {footer.legal.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
