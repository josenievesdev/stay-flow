"use client";

import Link from "next/link";
import { type KeyboardEvent, useRef } from "react";

import { Icon } from "@/components/casa-raiz/ui/icon";
import { casaRaizPublicContent } from "@/mocks/casa-raiz/content";

export function PublicMobileMenu() {
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const summaryRef = useRef<HTMLElement>(null);
  const { brand, navigation, primaryAction } = casaRaizPublicContent;

  function closeMenu() {
    detailsRef.current?.removeAttribute("open");
    summaryRef.current?.focus();
  }

  function keepFocusInside(event: KeyboardEvent<HTMLDetailsElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      closeMenu();
      return;
    }

    if (event.key !== "Tab" || !detailsRef.current?.open) return;

    const focusable = Array.from(
      detailsRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
    ).filter((element) => element.offsetParent !== null);
    const first = focusable[0];
    const last = focusable.at(-1);
    if (!first || !last) return;

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  return (
    <details
      className="cr-public-mobile-menu"
      onKeyDown={keepFocusInside}
      onToggle={() => {
        if (detailsRef.current?.open) closeButtonRef.current?.focus();
      }}
      ref={detailsRef}
    >
      <summary aria-label="Abrir navegación" ref={summaryRef}>
        <span className="cr-visually-hidden">Menú</span>
        <Icon name="menu" size={20} />
      </summary>
      <div className="cr-public-mobile-menu__panel">
        <div className="cr-public-mobile-menu__top">
          <Link href="/" onClick={closeMenu}>
            {brand.name}
          </Link>
          <button
            aria-label="Cerrar navegación"
            onClick={closeMenu}
            ref={closeButtonRef}
            type="button"
          >
            <Icon name="close" size={20} />
          </button>
        </div>
        <nav aria-label="Navegación móvil">
          <ul>
            {navigation.filter((item) => item.mobile).map((item, index) => (
              <li key={item.href}>
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <Link href={item.href} onClick={closeMenu}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link className="cr-button cr-button--primary" href={primaryAction.href} onClick={closeMenu}>
            <span>{primaryAction.label}</span>
            <Icon name="arrow-right" size={16} />
          </Link>
        </nav>
      </div>
    </details>
  );
}
