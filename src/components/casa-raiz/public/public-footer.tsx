import Link from "next/link";

import { Divider } from "@/components/casa-raiz/ui/layout";
import { casaRaizPublicContent } from "@/mocks/casa-raiz/content";

export function CasaRaizPublicFooter() {
  const { brand, footer } = casaRaizPublicContent;

  return (
    <footer className="cr-public-footer">
      <div className="cr-public-footer__inner">
        <div className="cr-public-footer__lead">
          <Link aria-label={`${brand.name}, inicio`} className="cr-public-footer__brand" href="/">
            {brand.name}
          </Link>
          <p>{footer.statement}</p>
        </div>

        <nav aria-label="Navegación del pie" className="cr-public-footer__nav">
          <p>Explorar</p>
          <ul>
            {footer.links.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="cr-public-footer__registry">
          <p>El registro</p>
          <strong>001</strong>
          <span>Primera casa · datos provisionales</span>
        </div>

        <Divider />
        <div className="cr-public-footer__bottom">
          <p>Casa Raíz · Foundation Pen</p>
          <p>{footer.notice}</p>
        </div>
      </div>
    </footer>
  );
}
