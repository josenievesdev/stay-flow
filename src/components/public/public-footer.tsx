import Link from "next/link";

import type { CompanyBrand, CompanyContent, ContactContent } from "@/types/public";

interface FooterNavigationLinkProps {
  readonly href: string;
  readonly label: string;
}

function FooterNavigationLink({ href, label }: FooterNavigationLinkProps) {
  const className =
    "public-footer-link";

  return href.startsWith("/") ? (
    <Link className={className} href={href}>
      {label}
    </Link>
  ) : (
    <a className={className} href={href}>
      {label}
    </a>
  );
}

interface PublicFooterProps {
  readonly brand: CompanyBrand;
  readonly contact: ContactContent;
  readonly content: CompanyContent["footer"];
}

export function PublicFooter({ brand, contact, content }: PublicFooterProps) {
  return (
    <footer className="public-footer" id="public-footer">
      <div className="public-footer-inner">
        <div className="public-footer-brand">
          <Link aria-label={`${brand.name}, inicio`} href="/" translate="no">
            {brand.name}
          </Link>
          <p>{brand.descriptor}</p>
          <p>{content.demoNotice}</p>
        </div>

        {content.groups.map((group) => (
          <nav aria-label={group.title} className="public-footer-group" key={group.id}>
            <h2>{group.title}</h2>
            <ul>
              {group.links.map((link) => (
                <li key={link.href + link.label}>
                  <FooterNavigationLink href={link.href} label={link.label} />
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div className="public-footer-channels" aria-label="Canales de contacto">
          {contact.channels.map((channel) => (
            <a href={channel.href} key={channel.id}>
              <span>{channel.label}</span>
              <small>{channel.value}</small>
            </a>
          ))}
        </div>
      </div>

      <div className="public-footer-bottom">
        <p>{content.legal}</p>
        <p>{content.demoNotice}</p>
      </div>
    </footer>
  );
}
