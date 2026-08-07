"use client";

import Link from "next/link";

import { useUmbralHome } from "@/components/public/umbral/umbral-home-shell";
import { UmbralWhatsappLink } from "@/components/public/umbral/umbral-whatsapp-link";

export function UmbralHeader() {
  const { content, menuOpen, openMenu } = useUmbralHome();

  return (
    <header className="umbral-header">
      <Link aria-label={`${content.brand.name}, inicio`} className="umbral-brand" href="/">
        <span translate="no">{content.brand.name}</span>
        <small>{content.brand.descriptor}</small>
      </Link>

      <div className="umbral-header-desktop">
        <nav aria-label="Navegación principal de Umbral">
          <ul>
            {content.navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <span aria-hidden="true" className="umbral-header-divider" />
        <UmbralWhatsappLink
          className="umbral-header-whatsapp"
          label="WhatsApp"
        />
        <button
          aria-controls="umbral-menu"
          aria-expanded={menuOpen}
          className="umbral-index-button"
          onClick={openMenu}
          type="button"
        >
          <span>Índice</span>
          <span aria-hidden="true" className="umbral-menu-glyph">
            <i />
            <i />
          </span>
        </button>
      </div>

      <button
        aria-controls="umbral-menu"
        aria-expanded={menuOpen}
        aria-label="Abrir índice"
        className="umbral-menu-button"
        onClick={openMenu}
        type="button"
      >
        <span aria-hidden="true" />
        <span aria-hidden="true" />
      </button>
    </header>
  );
}
