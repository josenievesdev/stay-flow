"use client";

import type { ReactNode } from "react";

import { useUmbralHome } from "@/components/public/umbral/umbral-home-shell";

interface UmbralWhatsappLinkProps {
  readonly children?: ReactNode;
  readonly className: string;
  readonly label: string;
  readonly showPulse?: boolean;
}

export function UmbralWhatsappLink({
  children,
  className,
  label,
  showPulse = true,
}: UmbralWhatsappLinkProps) {
  const { whatsappHref, whatsappWarning } = useUmbralHome();
  const content = (
    <>
      {showPulse ? <span aria-hidden="true" className="umbral-whatsapp-signal" /> : null}
      <span>{label}</span>
      {children ?? <span aria-hidden="true">↗</span>}
    </>
  );

  if (!whatsappHref) {
    return (
      <button className={className} disabled title={whatsappWarning} type="button">
        {content}
      </button>
    );
  }

  return (
    <a
      className={className}
      data-whatsapp-link="true"
      href={whatsappHref}
      rel="noreferrer"
      target="_blank"
    >
      {content}
    </a>
  );
}
