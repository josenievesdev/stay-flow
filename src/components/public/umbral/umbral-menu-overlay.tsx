"use client";

import Image from "next/image";
import { useRef } from "react";

import { useUmbralDialog } from "@/components/public/umbral/use-umbral-dialog";
import { useUmbralHome } from "@/components/public/umbral/umbral-home-shell";
import { UmbralWhatsappLink } from "@/components/public/umbral/umbral-whatsapp-link";

export function UmbralMenuOverlay() {
  const { closeMenu, content, menuOpen, openBooking } = useUmbralHome();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useUmbralDialog({
    closeDuration: 420,
    dialogRef,
    initialFocusRef: closeButtonRef,
    open: menuOpen,
  });

  return (
    <dialog
      aria-labelledby="umbral-menu-title"
      className="umbral-menu-overlay"
      id="umbral-menu"
      onCancel={(event) => {
        event.preventDefault();
        closeMenu();
      }}
      onClose={closeMenu}
      ref={dialogRef}
    >
      <div className="umbral-menu-inner">
        <div className="umbral-menu-topline">
          <h2 id="umbral-menu-title" translate="no">
            {content.brand.name}
          </h2>
          <button
            aria-label="Cerrar índice"
            className="umbral-menu-close"
            onClick={closeMenu}
            ref={closeButtonRef}
            type="button"
          >
            <span className="umbral-menu-close-label">Cerrar</span>
            <span aria-hidden="true">×</span>
          </button>
        </div>

        <div className="umbral-menu-layout">
          <nav aria-label="Índice de la página principal">
            <ol>
              {content.navigation.map((item, index) => (
                <li key={item.href}>
                  <a href={item.href} onClick={closeMenu}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="umbral-menu-booking-item">
                <button onClick={() => openBooking()} type="button">
                  <span>04</span>
                  Consultar fechas
                </button>
              </li>
            </ol>
          </nav>

          <div className="umbral-menu-aside">
            <div className="umbral-menu-image">
              <Image
                alt={content.menuImage.alt}
                blurDataURL={content.menuImage.blurDataURL}
                fill
                placeholder="blur"
                sizes="(min-width: 900px) 46vw, 1px"
                src={content.menuImage.src}
                style={{ objectPosition: content.menuImage.objectPosition }}
              />
              <span>Foto de apoyo en el índice</span>
            </div>
            <div className="umbral-menu-property">
              <span>Sede 01 · Casa Raíz Centro</span>
              <span>Abierta</span>
            </div>
            <UmbralWhatsappLink
              className="umbral-menu-whatsapp"
              label="Hablar por WhatsApp"
            />
          </div>
        </div>

        <div className="umbral-menu-mobile-actions">
          <button onClick={() => openBooking()} type="button">
            Consultar fechas
          </button>
          <UmbralWhatsappLink
            className="umbral-menu-mobile-whatsapp"
            label="Hablar por WhatsApp"
            showPulse={false}
          />
        </div>
      </div>
    </dialog>
  );
}
