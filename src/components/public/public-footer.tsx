import Link from "next/link";

import { BrandMark } from "@/components/public/brand-mark";
import { Icon } from "@/components/ui/icon";
import { TextLink } from "@/components/ui/button";
import type { CompanyBrand, CompanyContent, ContactContent } from "@/types/public";

interface FooterNavigationLinkProps {
  readonly href: string;
  readonly label: string;
}

function FooterNavigationLink({ href, label }: FooterNavigationLinkProps) {
  const className =
    "inline-flex min-h-11 items-center text-sm text-surface/72 transition-colors hover:text-surface";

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
    <footer className="bg-primary-strong text-surface" id="footer-contact">
      <div className="content-shell py-16 sm:py-20 lg:py-24">
        <div className="grid gap-12 border-b border-surface/18 pb-14 lg:grid-cols-[1.1fr_.9fr] lg:gap-20">
          <div>
            <Link aria-label={`${brand.name}, inicio`} href="/">
              <BrandMark descriptor={brand.descriptor} inverse name={brand.name} />
            </Link>
            <p className="mt-8 max-w-lg font-display text-3xl leading-[1.08] text-sand text-pretty sm:text-5xl">
              {content.statement}
            </p>
            <TextLink className="mt-8" href="/contacto#consulta" inverse>
              {content.contactLabel}
            </TextLink>
          </div>

          <div className="grid gap-10 sm:grid-cols-2">
            {content.groups.map((group) => (
              <nav aria-label={group.title} key={group.id}>
                <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-sand">
                  {group.title}
                </h2>
                <ul className="mt-4 space-y-1">
                  {group.links.map((link) => (
                    <li key={link.href + link.label}>
                      <FooterNavigationLink href={link.href} label={link.label} />
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="grid gap-6 border-b border-surface/18 py-8 sm:grid-cols-3">
          {contact.channels.map((channel) => (
            <a
              className="group flex min-h-14 items-center gap-3 text-sm text-surface/72 transition-colors hover:text-surface"
              href={channel.href}
              key={channel.id}
            >
              <span className="grid size-10 place-items-center rounded-full border border-surface/25 text-sand transition-colors group-hover:border-sand">
                <Icon name={channel.icon} size={17} />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-bold text-surface">{channel.label}</span>
                <span className="mt-0.5 block break-words text-xs">{channel.value}</span>
              </span>
            </a>
          ))}
        </div>

        <div className="flex flex-col gap-3 pt-6 text-xs leading-5 text-surface/65 sm:flex-row sm:justify-between">
          <p>{content.legal}</p>
          <p className="max-w-xl sm:text-right">{content.demoNotice}</p>
        </div>
      </div>
    </footer>
  );
}
