import Link from "next/link";

import { UmbralWhatsappLink } from "@/components/public/umbral/umbral-whatsapp-link";
import type { UmbralHomeContent } from "@/types/public";

interface UmbralFooterProps {
  readonly content: UmbralHomeContent;
}

export function UmbralFooter({ content }: UmbralFooterProps) {
  return (
    <footer className="umbral-footer" id="umbral-footer">
      <div className="umbral-content-width">
        <div className="umbral-footer-brand">
          <Link aria-label={`${content.brand.name}, inicio`} href="/" translate="no">
            {content.brand.name}
          </Link>
          <span>{content.brand.descriptor}</span>
        </div>
        <nav aria-label="Navegación del pie">
          <ul>
            {content.footerNavigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
            <li>
              <UmbralWhatsappLink
                className="umbral-footer-whatsapp"
                label="WhatsApp"
                showPulse={false}
              />
            </li>
          </ul>
        </nav>
        <p>{content.footer.disclaimer}</p>
      </div>
    </footer>
  );
}
